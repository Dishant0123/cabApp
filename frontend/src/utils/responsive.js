import {Dimensions} from 'react-native';

const {width, height} = Dimensions.get('window');

const guidelineBaseWidth = 390;
const guidelineBaseHeight = 844;

export const scaleWidth = size =>
  (width / guidelineBaseWidth) * size;

export const scaleHeight = size =>
  (height / guidelineBaseHeight) * size;

export const moderateScale = (size, factor = 0.5) =>
  size + (scaleWidth(size) - size) * factor;