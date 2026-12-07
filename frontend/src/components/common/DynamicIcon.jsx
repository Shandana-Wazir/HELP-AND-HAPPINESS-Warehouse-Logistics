import {
  ArrowLeftRight,
  Boxes,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Combine,
  FileCheck2,
  Globe2,
  Layers,
  MapPin,
  Navigation,
  PackageCheck,
  PackagePlus,
  ShieldCheck,
  Ship,
  SlidersHorizontal,
  Tag,
  Truck,
  Warehouse,
} from 'lucide-react';

const ICON_MAP = {
  Warehouse,
  Truck,
  Combine,
  ArrowLeftRight,
  Globe2,
  Boxes,
  ClipboardCheck,
  PackageCheck,
  Layers,
  Tag,
  Clock,
  Navigation,
  PackagePlus,
  CheckCircle2,
  MapPin,
  Ship,
  FileCheck2,
  SlidersHorizontal,
  ShieldCheck,
};

const DynamicIcon = ({ name, className = 'h-5 w-5' }) => {
  const Icon = ICON_MAP[name] || Warehouse;
  return <Icon className={className} aria-hidden="true" />;
};

export default DynamicIcon;
