'use client';

import Image, { type ImageProps } from 'next/image';
import { CldImage } from 'next-cloudinary';

// '/projects/…' is a file in public/, anything else a Cloudinary public ID
const ProjectImage = ({
    src,
    alt,
    ...props
}: Omit<ImageProps, 'src'> & { src: string }) =>
    src.startsWith('/') ? (
        <Image src={src} alt={alt} {...props} />
    ) : (
        <CldImage
            src={src}
            alt={alt}
            {...(props as Omit<React.ComponentProps<typeof CldImage>, 'src' | 'alt'>)}
        />
    );

export default ProjectImage;
