import {StyleSheet} from 'react-native';

import {
  COLORS,
  FONT,
  TYPOGRAPHY,
} from '@theme';

import {moderateScale} from '@utils/responsive';

const createVariant = value => ({
  fontSize: moderateScale(value.fontSize),
  lineHeight: moderateScale(value.lineHeight),
  letterSpacing: value.letterSpacing,
});

const styles = StyleSheet.create({
  base: {
    color: COLORS.textPrimary,
    includeFontPadding: false,
    textAlignVertical: 'center',
  },

  variant: {
    display: createVariant(TYPOGRAPHY.display),

    h1: createVariant(TYPOGRAPHY.h1),

    h2: createVariant(TYPOGRAPHY.h2),

    h3: createVariant(TYPOGRAPHY.h3),

    title: createVariant(TYPOGRAPHY.title),

    subtitle: createVariant(TYPOGRAPHY.subtitle),

    body: createVariant(TYPOGRAPHY.body),

    caption: createVariant(TYPOGRAPHY.caption),

    tiny: createVariant(TYPOGRAPHY.tiny),
  },

  weight: {
    regular: {
      fontFamily: FONT.regular,
    },

    medium: {
      fontFamily: FONT.medium,
    },

    semiBold: {
      fontFamily: FONT.semiBold,
    },

    bold: {
      fontFamily: FONT.bold,
    },
  },
});

export default styles;