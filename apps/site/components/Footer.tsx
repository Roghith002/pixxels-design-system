import { asset, GITHUB, PORTFOLIO } from '@/lib/base';
import FooterWordmark from './FooterWordmark';

const ARROW = (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
    <path
      d="M4 10h11M10.5 5l5 5-5 5"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="square"
    />
  </svg>
);

/** The Pixxels mark redrawn as line art: frame, grid, selection box with four handles, cursor. */
function Mark() {
  return (
    <svg className="ft__mark" viewBox="0 0 800 800" fill="none" aria-hidden="true">
      <g clipPath="url(#ft-mark-clip)">
        <path
          d="M0 120C0 53.7258 53.7258 0 120 0H680C746.274 0 800 53.7258 800 120V680C800 746.274 746.274 800 680 800H120C53.7258 800 0 746.274 0 680V120Z"
          fill="white"
        />
        <rect
          className="ft__m-sel"
          x="160"
          y="160"
          width="480"
          height="480"
          fill="#7A3EED"
          fillOpacity="0.1"
          strokeWidth="10"
          stroke="#7A3EED"
        />
        <path d="M160 800V0" strokeWidth="10" stroke="#7A3EED" strokeOpacity="0.3" />
        <path d="M800 160H0" strokeWidth="10" stroke="#7A3EED" strokeOpacity="0.3" />
        <path d="M800 640H0" strokeWidth="10" stroke="#7A3EED" strokeOpacity="0.3" />
        <path d="M640 800V0" strokeWidth="10" stroke="#7A3EED" strokeOpacity="0.3" />
        <rect
          x="130"
          y="130"
          width="60"
          height="60"
          rx="30"
          fill="white"
          strokeWidth="10"
          stroke="#7A3EED"
        />
        <rect
          x="130"
          y="610"
          width="60"
          height="60"
          rx="30"
          fill="white"
          strokeWidth="10"
          stroke="#7A3EED"
        />
        <rect
          x="610"
          y="130"
          width="60"
          height="60"
          rx="30"
          fill="white"
          strokeWidth="10"
          stroke="#7A3EED"
        />
        <rect
          x="610"
          y="610"
          width="60"
          height="60"
          rx="30"
          fill="white"
          strokeWidth="10"
          stroke="#7A3EED"
        />
        <path
          className="ft__m-cur"
          d="M281.193 284.37C275.738 269.865 289.95 255.648 304.307 261.249L548.51 355.17C564.159 361.201 563.729 383.46 547.794 388.773L443.566 423.529L408.822 527.789C403.51 543.73 381.115 544.161 375.229 528.507L281.193 284.226V284.37Z"
          fill="#7A3EED"
        />
      </g>
      <path
        d="M120 5H680C743.513 5 795 56.4873 795 120V680C795 743.513 743.513 795 680 795H120C56.4873 795 5 743.513 5 680V120C5 56.4873 56.4873 5 120 5Z"
        stroke="#C2A6F7"
        strokeWidth="10"
      />
      <defs>
        <clipPath id="ft-mark-clip">
          <path d="M0 120C0 53.7258 53.7258 0 120 0H680C746.274 0 800 53.7258 800 120V680C800 746.274 746.274 800 680 800H120C53.7258 800 0 746.274 0 680V120Z" />
        </clipPath>
      </defs>
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="ft" id="footer">
      <div className="ft__sheet">
        <i className="ft__x ft__x--tl" />
        <i className="ft__x ft__x--tr" />

        <div className="ft__grid">
          <div className="ft__c ft__c--head" data-foot="col">
            <p className="ft__big">
              One system.
              <br />
              The same in Figma and in code.
            </p>
          </div>
          <nav className="ft__c ft__c--nav" data-foot="col" aria-label="Resources">
            <b>Resources</b>
            <a href={asset('/docs/')}>Docs</a>
            <a href={asset('/licence/')}>Licence</a>
            <a href={GITHUB} target="_blank" rel="noreferrer">
              GitHub
            </a>
          </nav>
          <div className="ft__c ft__c--form" data-foot="col">
            <b>Say hello</b>
            <p className="ft__ask">
              Have a question, some feedback or an idea for Pixxels? Send it my way.
            </p>
            <a className="ft__mail" href="mailto:roghith002@gmail.com?subject=Pixxels">
              roghith002@gmail.com
            </a>
            {PORTFOLIO && (
              <a className="ft__port" href={PORTFOLIO} target="_blank" rel="noreferrer">
                See more of my work →
              </a>
            )}
          </div>
          <div className="ft__c ft__c--mark" data-foot="col">
            <Mark />
          </div>
        </div>

        <FooterWordmark />

        <div className="ft__legal">
          <p className="ft__c ft__c--copy">
            Designed and built by{' '}
            {PORTFOLIO ? (
              <a href={PORTFOLIO} target="_blank" rel="noreferrer">
                Roghith JM
              </a>
            ) : (
              'Roghith JM'
            )}
            <span className="ft__yr">· © 2026</span>
          </p>
          <div className="ft__legal-r">
            <a className="ft__btn" href={asset('/licence/')}>
              Licence
            </a>
            <a className="ft__btn" href={asset('/terms/')}>
              Terms and conditions
            </a>
            <a className="ft__btn" href={asset('/privacy/')}>
              Privacy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
