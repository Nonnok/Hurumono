import { iconRegistry, IconName } from '@assets/iconRegistry';

type Props = {
  name: IconName;
  size: number;
  color: string;
};

const Icon = ({ name, size, color }: Props): React.JSX.Element | null => {
  const SvgIcon = iconRegistry[name];
  if (!SvgIcon) return null;
  return <SvgIcon width={size} height={size} color={color} fill={color} />;
};

export default Icon;
