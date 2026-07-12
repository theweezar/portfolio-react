import { FONT_AWS_ICON_CLASS, type IconName } from "@/types/icon";
import type { IconProp } from "@fortawesome/fontawesome-svg-core";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

type Props = {
  name: IconName;
  color: string;
  size?: number;
};

export function FontAWSIcon({ name, color, size }: Props) {
  const iconClass = FONT_AWS_ICON_CLASS[name];
  const sizeStyle = {
    width: size ? size : 12,
    height: size ? size : 12,
  };
  return iconClass && <FontAwesomeIcon
    icon={iconClass as IconProp}
    style={{
      color,
      ...sizeStyle
    }}
  />;
}