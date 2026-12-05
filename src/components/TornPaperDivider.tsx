interface TornPaperDividerProps {
  topBg?: string;
  bottomBg?: string;
  accentColor?: string;
  variant?: 'jagged' | 'wave' | 'collage';
  flip?: boolean;
  className?: string;
}

const paths: Record<
  'jagged' | 'wave' | 'collage',
  { accent: string; foreground: string; inkLine: string }
> = {
  jagged: {
    accent:
      'M0,36 L48,18 L92,34 L145,14 L205,30 L268,12 L332,32 L398,16 L460,34 L525,11 L592,29 L655,15 L722,34 L790,12 L860,31 L925,14 L992,33 L1060,12 L1128,31 L1192,15 L1260,32 L1325,13 L1388,30 L1440,18 L1440,80 L0,80 Z',
    foreground:
      'M0,46 L52,26 L104,44 L162,22 L222,42 L286,20 L348,43 L414,24 L478,45 L544,21 L612,41 L678,24 L744,44 L810,20 L878,42 L942,24 L1010,43 L1078,22 L1146,42 L1212,24 L1280,43 L1346,21 L1404,40 L1440,28 L1440,80 L0,80 Z',
    inkLine:
      'M0,46 L52,26 L104,44 L162,22 L222,42 L286,20 L348,43 L414,24 L478,45 L544,21 L612,41 L678,24 L744,44 L810,20 L878,42 L942,24 L1010,43 L1078,22 L1146,42 L1212,24 L1280,43 L1346,21 L1404,40 L1440,28',
  },
  wave: {
    accent:
      'M0,28 Q75,8 150,26 T300,24 T450,28 T600,20 T750,28 T900,22 T1050,29 T1200,20 T1350,27 L1440,22 L1440,80 L0,80 Z',
    foreground:
      'M0,40 Q80,18 160,38 T320,34 T480,41 T640,31 T800,40 T960,32 T1120,41 T1280,31 L1440,39 L1440,80 L0,80 Z',
    inkLine:
      'M0,40 Q80,18 160,38 T320,34 T480,41 T640,31 T800,40 T960,32 T1120,41 T1280,31 L1440,39',
  },
  collage: {
    accent:
      'M0,22 L65,38 L120,16 L190,34 L248,14 L320,36 L390,12 L456,35 L532,17 L602,38 L674,15 L746,35 L818,14 L890,37 L962,16 L1034,36 L1106,14 L1178,35 L1250,15 L1322,36 L1390,18 L1440,30 L1440,80 L0,80 Z',
    foreground:
      'M0,34 L72,50 L134,27 L204,46 L264,25 L336,48 L404,23 L472,46 L546,28 L618,49 L690,26 L762,47 L834,25 L906,48 L978,27 L1050,47 L1122,25 L1194,46 L1266,26 L1338,48 L1404,29 L1440,40 L1440,80 L0,80 Z',
    inkLine:
      'M0,34 L72,50 L134,27 L204,46 L264,25 L336,48 L404,23 L472,46 L546,28 L618,49 L690,26 L762,47 L834,25 L906,48 L978,27 L1050,47 L1122,25 L1194,46 L1266,26 L1338,48 L1404,29 L1440,40',
  },
};

export default function TornPaperDivider({
  topBg = '#FAF9F6',
  bottomBg = '#1E1B4B',
  accentColor = '#FB7185',
  variant = 'jagged',
  flip = false,
  className = '',
}: TornPaperDividerProps) {
  const activePath = paths[variant];

  return (
    <div
      aria-hidden="true"
      className={`relative w-full overflow-hidden leading-none select-none ${
        flip ? 'scale-x-[-1]' : ''
      } ${className}`}
      style={{ backgroundColor: topBg }}
    >
      <svg
        viewBox="0 0 1440 80"
        preserveAspectRatio="none"
        className="block h-12 sm:h-16 md:h-20 w-full drop-shadow-[0_-4px_8px_rgba(24,24,27,0.12)]"
      >
        {/* Colored zine under-layer peek */}
        <path d={activePath.accent} fill={accentColor} />
        {/* Main foreground torn paper layer */}
        <path d={activePath.foreground} fill={bottomBg} />
        {/* Crisp thin ink outline along the tear */}
        <path
          d={activePath.inkLine}
          fill="none"
          stroke="#18181B"
          strokeWidth="2"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}
