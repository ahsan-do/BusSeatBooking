import * as React from "react";
import Svg, {Path, SvgProps} from "react-native-svg";
const Arrow = (props:SvgProps) => (
    <Svg
        width={26}
        height={26}
        viewBox="0 0 24 24"
        fill="none"
        {...props}
    >
        <Path
            d="M14.99 3.5L20.01 8.51M14.99 13.01V3.5M14.99 20.5V17M9.00999 20.5L3.98999 15.49M9.00999 10.99V20.5M9.00999 3.5V7"
            stroke="white"
            strokeWidth={1.5}
            strokeMiterlimit={10}
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </Svg>
);
export default Arrow;
