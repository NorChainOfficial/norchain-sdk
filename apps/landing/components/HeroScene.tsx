import Image from 'next/image';
import aurora from '@/public/photos/aurora.webp';

export default function HeroScene() {
  return (
    <div className="scene">
      <Image src={aurora} alt="Northern lights over mountains and sea in Lofoten, Norway" decoding="sync" priority />
    </div>
  );
}
