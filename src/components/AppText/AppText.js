import React from 'react';
import {Text} from 'react-native';

import styles from './AppText.styles';

const AppText = ({
  children,
  variant = 'body',
  weight = 'regular',
  color,
  align = 'left',
  numberOfLines,
  style,
  onPress,
}) => {
  return (
    <Text
      numberOfLines={numberOfLines}
      onPress={onPress}
      allowFontScaling={false}
      style={[
        styles.base,

        styles.variant[variant],

        styles.weight[weight],

        {
          textAlign: align,
        },

        color && {
          color,
        },

        style,
      ]}>
      {children}
    </Text>
  );
};

export default React.memo(AppText);