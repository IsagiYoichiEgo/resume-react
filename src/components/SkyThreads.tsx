// Silk pulled between the corners and the skyline, behind the static cover art.
export function SkyThreads(){
  return <svg className="sky-threads" viewBox="0 0 1440 900" fill="none" preserveAspectRatio="none" aria-hidden="true">
    <defs>
      <linearGradient id="strand" x1="0" y1="1" x2=".72" y2=".04">
        <stop stopColor="#ffc0c8" stopOpacity=".06"/>
        <stop offset=".45" stopColor="#ffd9e0" stopOpacity=".54"/>
        <stop offset="1" stopColor="#78defa" stopOpacity=".29"/>
      </linearGradient>
      <path id="silk-l" d="M-28 272Q79 561 628 576"/>
      <path id="silk-r" d="M1508 115Q1262 564 810 763"/>
    </defs>
    <g className="sky-weave" stroke="url(#strand)" strokeWidth="1.2">
      <use href="#silk-l"/>
      <path d="M-29 312Q169 589 590 643M-20 393Q151 645 570 757M-25 459Q145 736 552 830M-15 526Q87 723 403 901"/>
      <path d="M56 403Q53 424 92 446Q96 499 109 532Q107 566 104 598Q113 650 102 676M129 461Q139 494 175 503Q177 547 186 590Q182 628 180 664Q189 710 161 730M247 515Q252 550 295 563Q277 610 289 649Q271 696 256 715Q254 767 240 789"/>
      <use href="#silk-r"/>
      <path d="M1500 248Q1252 625 891 795M1486 387Q1303 647 944 850M1465 499Q1266 740 1013 914"/>
      <path d="M1394 293Q1393 347 1394 393Q1374 458 1400 494Q1399 533 1421 551M1303 400Q1298 449 1307 488Q1304 540 1325 570Q1327 610 1351 624M1191 507Q1184 567 1198 580Q1194 626 1221 659Q1225 699 1247 720M1052 620Q1048 657 1061 690Q1057 728 1080 767Q1087 809 1117 835"/>
    </g>
    <g className="sky-pulse" stroke="#fff" strokeWidth="2" strokeLinecap="round">
      <use href="#silk-l"/><use href="#silk-r"/>
    </g>
  </svg>;
}
