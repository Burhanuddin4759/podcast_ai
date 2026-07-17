import { Text, TextStyle, TextProps } from 'react-native'
import React, { FC } from 'react'
import { Colors, Fonts } from '../../constants/enums'
import { RFValue } from 'react-native-responsive-fontsize'

interface CustomTextProps extends TextProps {
    text?: string
    style?: TextStyle
    color?: string
    fontSize?: number
    fontFamily?: string
    children?: React.ReactNode
}

const CustomText: FC<CustomTextProps> = ({
    color,
    style,
    text,
    fontSize,
    fontFamily,
    children,
    ...rest
}) => {
    return (
        <Text
            allowFontScaling={false}
            style={[
                {
                    color: color ?? Colors.text,
                    fontSize: RFValue(fontSize ?? 13),
                    fontFamily: fontFamily ?? Fonts.Bold,
                },
                style,
            ]}
            {...rest}
        >
            {text ?? children}
        </Text>
    )
}

export default CustomText
