import Image from "next/image";
import photo from "@/app/priyansi.jpg";

/** Always sits next to the name, so the alt text is empty. */
export function Avatar() {
  return <Image className="avatar" src={photo} alt="" sizes="80px" loading="eager" />;
}
