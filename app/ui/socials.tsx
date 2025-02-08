'use client'

import { faEnvelope, faFileLines } from '@fortawesome/free-regular-svg-icons';
import { faGithub, faLinkedin } from '@fortawesome/free-brands-svg-icons';
import Link from 'next/link';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

const links = [
  { name: 'linkedin', href: 'https://www.linkedin.com/in/rodrigo-he/', icon: faLinkedin },
  { name: 'email', href: 'mailto:contact@rodrigohe.ca', icon: faEnvelope },
  { name: 'github', href: 'https://github.com/rodrigohe', icon: faGithub },
];

export default function Socials() {

  return (
    <>
      <Link
        href={'/resume'}
        className={'rounded-full border border-solid border-black/[.08] dark:border-white/[.145] transition-colors flex items-center justify-center hover:bg-[#f2f2f2] dark:hover:bg-[#1a1a1a] hover:border-transparent h-10 sm:h-12 px-4 sm:px-5 sm:min-w-20'}
      >
        <FontAwesomeIcon icon={faFileLines} size='xl' />
      </Link>
      {links.map((link) => {
        return (
          <Link
            key={link.name}
            href={link.href}
            className={'rounded-full border border-solid border-black/[.08] dark:border-white/[.145] transition-colors flex items-center justify-center hover:bg-[#f2f2f2] dark:hover:bg-[#1a1a1a] hover:border-transparent h-10 sm:h-12 px-4 sm:px-5 sm:min-w-20'}
            target='_blank'
            rel='noopener noreferrer'
          >
            <FontAwesomeIcon icon={link.icon} size='xl' />
          </Link>
        );
      })}
    </>
  )
}