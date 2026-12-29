const NON_TEXT_TYPES = new Set([
  'button',
  'checkbox',
  'color',
  'file',
  'hidden',
  'image',
  'radio',
  'range',
  'reset',
  'submit',
]);

const isEditable = (el: Element | null): el is HTMLElement => {
  if (!el || !(el instanceof HTMLElement)) return false;
  const tag = el.tagName.toUpperCase();
  if (tag === 'TEXTAREA' || tag === 'SELECT') return true;
  if (tag === 'INPUT') {
    const type = ((el as HTMLInputElement).type || 'text').toLowerCase();
    return !NON_TEXT_TYPES.has(type);
  }
  if (el.isContentEditable || el.getAttribute('contenteditable') === 'true') return true;
  const role = el.getAttribute('role');
  return role === 'textbox' || role === 'combobox' || role === 'spinbutton';
};

/** Keeps CSS viewport vars and focused inputs synchronized with virtual keyboards. */
export const initViewportKeyboardAdapter = (): (() => void) => {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return () => undefined;
  }

  const baselines: Record<'landscape' | 'portrait', number> = { landscape: 0, portrait: 0 };
  let scrollTimer: ReturnType<typeof setTimeout> | null = null;
  let focusOutTimer: ReturnType<typeof setTimeout> | null = null;
  let wasKeyboardOpen = false;

  const sync = (scrollIfNewlyOpen = false) => {
    const vv = window.visualViewport;
    const innerWidth = window.innerWidth;
    const innerHeight = window.innerHeight;
    const orientation = innerWidth >= innerHeight ? 'landscape' : 'portrait';
    const active = document.activeElement;
    const editableFocused = isEditable(active);

    if (!editableFocused) {
      const candidate = Math.max(innerHeight, vv?.height ?? 0);
      if (candidate > 0) baselines[orientation] = Math.max(baselines[orientation], candidate);
    }

    const visualHeight = vv?.height && vv.height > 0 ? vv.height : innerHeight;
    const viewportHeight = Math.round(Math.min(innerHeight || visualHeight, visualHeight));
    const offsetTop = Math.max(0, Math.round(vv?.offsetTop ?? 0));
    const baseline = baselines[orientation] || innerHeight;

    const keyboardOpen =
      (innerHeight > 0 && visualHeight < innerHeight * 0.78 && innerHeight - visualHeight > 120) ||
      (editableFocused && baseline - viewportHeight > 120 && viewportHeight <= 540) ||
      (editableFocused && innerWidth > innerHeight && viewportHeight > 0 && viewportHeight <= 480);

    const compactHeight = keyboardOpen || (viewportHeight > 0 && viewportHeight <= 540);
    const root = document.documentElement;
    if (viewportHeight > 0) root.style.setProperty('--app-vh', `${viewportHeight}px`);
    root.style.setProperty('--app-vvk-offset-top', `${offsetTop}px`);
    root.setAttribute('data-keyboard-open', keyboardOpen ? 'true' : 'false');
    root.setAttribute('data-compact-height', compactHeight ? 'true' : 'false');

    if (scrollIfNewlyOpen && !wasKeyboardOpen && keyboardOpen && editableFocused && active instanceof HTMLElement) {
      active.scrollIntoView?.({ block: 'center', inline: 'nearest', behavior: 'smooth' });
    }
    wasKeyboardOpen = keyboardOpen;
  };

  const handleViewportChange = () => sync(true);
  const handleFocusIn = (e: FocusEvent) => {
    if (focusOutTimer) clearTimeout(focusOutTimer);
    const target = e.target instanceof Element ? e.target : document.activeElement;
    if (!isEditable(target)) {
      sync(false);
      return;
    }
    sync(false);
    if (scrollTimer) clearTimeout(scrollTimer);
    scrollTimer = setTimeout(() => {
      sync(false);
      if (document.activeElement === target) {
        const root = document.documentElement;
        if (
          root.getAttribute('data-keyboard-open') === 'true' ||
          root.getAttribute('data-compact-height') === 'true'
        ) {
          target.scrollIntoView?.({ block: 'center', inline: 'nearest', behavior: 'smooth' });
        }
      }
    }, 150);
  };
  const handleFocusOut = () => {
    if (focusOutTimer) clearTimeout(focusOutTimer);
    focusOutTimer = setTimeout(() => sync(false), 120);
  };

  sync(false);
  window.addEventListener('resize', handleViewportChange);
  window.visualViewport?.addEventListener('resize', handleViewportChange);
  window.visualViewport?.addEventListener('scroll', handleViewportChange);
  document.addEventListener('focusin', handleFocusIn, true);
  document.addEventListener('focusout', handleFocusOut, true);

  return () => {
    if (scrollTimer) clearTimeout(scrollTimer);
    if (focusOutTimer) clearTimeout(focusOutTimer);
    window.removeEventListener('resize', handleViewportChange);
    window.visualViewport?.removeEventListener('resize', handleViewportChange);
    window.visualViewport?.removeEventListener('scroll', handleViewportChange);
    document.removeEventListener('focusin', handleFocusIn, true);
    document.removeEventListener('focusout', handleFocusOut, true);
  };
};
