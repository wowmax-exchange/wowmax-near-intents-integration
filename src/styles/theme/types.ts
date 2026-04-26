export type ThemeMode = 'dark' | 'light';

export interface Theme {
  mode: ThemeMode;
  body: {
    bgColor: string;
    bgImage: string;
    title: string;
    text: string;
  };
  colors: {
    title: string;
    text: string;
    text2: string;
    textHovered: string;
    red: string;
    green: string;
    yellow: string;
    blue: string;
    accent: string;
    accent2: string;
    accent3: string;
    gradient: string;
    gradientGreen: string;
    bg: string;
    border: string;
    borderLight: string;
    controlHovered: string; // swap details, settings, close button ...
    divider: string;
    scrollbar: string;
    link: string;
    linkVisited: string;

    input: {
      bg: string;
      focusedBorder: string;
      resetHovered: string;
    };

    button: {
      gradient: {
        bg: string;
        text: string;
        hovered: string;
        hoveredText: string;
        disabled: string;
        disabledText: string;
      };
      grey: {
        bg: string;
        text: string;
        hovered: string;
        hoveredText: string;
        disabled: string;
        disabledText: string;
      };
      green: {
        bg: string;
        text: string;
        hovered: string;
        hoveredText: string;
        disabled: string;
        disabledText: string;
      };
    };

    iconButton: string;

    modal: {
      bg: string;
      bgFlat: string;
      overlay: string;
      shadow: string;
      mobileShadow: string;
      swipeableLine: string;
    };

    table: {
      row: string;
      text: string;
      rowHovered: string;
    };

    footer: {
      linksDivider: string;
      mobileButtonsBg: string;
      mobileButtonsBorder: string;
    };

    form: {
      bg: string;
      shadow: string;
      block: string;
      blockBorder: string;
      input: string;
      max: string;
      maxHovered: string;
      notification: {
        bg: {
          danger: string;
          warning: string;
          info: string;
          success: string;
        };
        icon: {
          danger: string;
          warning: string;
          info: string;
          success: string;
        };
      };
    };

    settings: {
      radio: string;
      radioHovered: string;
      radioChecked: string;
      radioCheckedText: string;
      inputBg: string;
      inputBorder: string;
    };

    routing: {
      token: string;
      dex: string;
    };

    tokenSelect: {
      hovered: string;
      empty: string;
      emptyHovered: string;
      emptyHoveredText: string;
      fixedToken: string;
      fixedTokenHovered: string;
      fixedTokenBorder: string;
      fixedTokenRemove: string;
      fixedTokenRemoveBorder: string;
      fixedTokenRemoveHovered: string;
      token: string;
      tokenHovered: string;
      pin: string;
      pinHovered: string;
      pinActive: string;
    };

    details: {
      bg: string;
      border: string;
      divider: string;
    };

    chainSwitcher: {
      hoveredBorder: string;
      bg: string;
      shadow: string;
      chain: string;
      chainActive: string;
      chainActiveIcon: string;
    };

    walletButton: {
      inactive: string;
      inactiveText: string;
      inactiveHovered: string;
      inactiveHoveredText: string;
      active: string;
      activeHovered: string;
    };

    themeSwitcher: {
      bg: string;
      round: string;
      roundShadow: string;
      hoveredRound: string;
      iconActive: string;
      iconInactive: string;
    };

    notifications: {
      bg: string;
      shadow: string;
    };

    tooltip: {
      bg: string;
    };

    gaming: {
      gradient: string;
      gradientVertical: string;

      tabs: {
        bg: string;
        tab: string;
        tabHovered: string;
        boosterStep: string;
        boosterActiveStep: string;
        boosterActiveStepActive: string;
      };
      card: {
        bg: string;
        border: string;
        shadow: string;
        divider: string;
      };
      table: {
        row: string;
        arrow: string;
        progress: string;
        button: string;
        buttonHovered: string;
      };
      level: {
        progress: {
          bg: string;
          border: string;
          shadow: string;
          text: string;
        };
      };
      points: {
        amountBg: string;
      };
      booster: {
        stepper: {
          bg: string;
          border: string;
          shadow: string;
        };
        step: {
          bg: string;
          shadow: string;
          active: string;
        };
        tab: {
          border: string;
        };
      };
      invite: {
        gradient: string;
        percent: string;
        bonus: string;
        link: string;
        linkBorder: string;
      };
    };

    stats: {
      blockBg: string;
      chart: {
        bar: string;
        barHovered: string;
        dots: string;
        tooltipBg: string;
      };
      chainsSelect: {
        bg: string;
        icon?: string;
      };
      table: {
        row: string;
        link?: string;
      };
    };
  };
}
