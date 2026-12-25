import Image from 'next/image';
import Link from 'next/link';
import { getLocalizedStudies } from '@/app/lib/case-studies';
import type { Locale } from '../../i18n/config';
import type { Dictionary } from '../../i18n/dictionaries/en';

const Projects = ({ lang, dict }: { lang: Locale; dict: Dictionary }) => {
    const featuredStudies = getLocalizedStudies(lang).filter(
        (c) => c.featured === true,
    );

    return (
        <section className="flex flex-col gap-4">
            <p className="text-sm text-muted reveal">
                <span className="text-accent font-bold">02</span>{' '}
                {dict.home.featuredEyebrow}
            </p>
            <h2 className="text-3xl md:text-4xl font-bold wipe">
                $ ls -la ~/projects
            </h2>
            <div className="border-t border-border">
                {featuredStudies.map((c) => (
                    <Link
                        key={c.slug}
                        href={`/${lang}/projects/${c.slug}`}
                        className="row reveal grid grid-cols-[40px_1fr] gap-x-4 gap-y-2 md:grid-cols-[40px_1fr_220px_64px_24px] md:gap-6 items-start md:items-center py-5 px-1 md:px-4 border-b border-border"
                    >
                        {c.teaser ? (
                            <Image
                                src={c.teaser.icon}
                                alt=""
                                width={40}
                                height={40}
                            />
                        ) : (
                            <span
                                aria-hidden="true"
                                className="text-lg text-dim text-center"
                            >
                                ~/
                            </span>
                        )}
                        <span className="flex flex-col gap-1">
                            <span className="text-lg font-bold">
                                {c.teaser?.name ?? c.title}
                            </span>
                            <span className="text-sm text-muted leading-relaxed">
                                {c.teaser?.line ?? c.summary}
                            </span>
                        </span>
                        <span className="col-start-2 md:col-start-auto text-xs text-accent leading-relaxed">
                            {(c.teaser?.tech ?? c.tech).join(' · ')}
                        </span>
                        <span className="hidden md:block text-xs text-dim">
                            {c.started.slice(0, 7)}
                        </span>
                        <span
                            aria-hidden="true"
                            className="arrow text-dim text-lg hidden md:block"
                        >
                            →
                        </span>
                    </Link>
                ))}
            </div>
            <Link
                href={`/${lang}/projects`}
                className="text-xs text-accent reveal min-h-11 flex items-center"
            >
                cd projects/ →
            </Link>
        </section>
    );
};

export default Projects;
