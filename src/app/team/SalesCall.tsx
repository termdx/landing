/** The phone stays on the floor while the receiver follows the caller. */
export default function SalesCall() {
  return (
    <section className="sales-call">
      <div className="player-tag">
        <h2>Shashi</h2>
        <span>Sales, your first call</span>
      </div>
      <svg
        role="img"
        aria-label="Shashi as a black office cat, taking a call and bonking his head against the edge of the screen"
        viewBox="0 0 56 64"
        shapeRendering="crispEdges"
        fill="#111927"
      >
        {/* Tail, trousers and shoes */}
        <path d="M24 53H17V51H14V48H11V40H13V38H16V40H17V47H19V49H24ZM21 44H39V59H43V61H45V64H34V62H33V53H30V60H32V64H20V61H22Z" />
        <path
          fill="#465576"
          d="M23 48H28V50H25V58H23ZM34 48H37V58H35V51H34ZM36 60H41V61H36ZM23 60H28V61H23Z"
        />
        <g className="sales-jacket">
          <path d="M20 25H37V29H40V33H42V43H39V48H20V43H17V31H20Z" />
          <path
            fill="#08746b"
            d="M22 28H36V31H38V35H40V41H38V46H22V40H19V32H22Z"
          />
          <path
            fill="#f9ffed"
            d="M26 29H37V33H36V37H34V41H32V38H30V35H28V32H26Z"
          />
          <path
            fill="#ffe556"
            d="M32 31H36V34H35V36H36V41H35V43H33V41H32V36H33V34H32Z"
          />
          <path
            fill="#56c5ad"
            d="M24 31H26V34H28V37H30V40H32V42H29V40H27V38H25V36H23V34H24ZM23 43H28V44H23Z"
          />
          <path d="M36 44H41V47H39V49H36Z" />
        </g>

        {/* Coiled cord and rotary base */}
        <path
          className="phone-cord"
          fill="none"
          stroke="#111927"
          strokeWidth="2"
          d="M9 56V50H6V47H10V44H6V41H10V38H6V35H10V32H7V27H13"
        />
        <path d="M2 58H4V54H15V56H17V58H19V64H1V60H2Z" />
        <path fill="#ff572d" d="M3 60H5V56H14V58H15V60H17V62H3Z" />
        <path
          fill="#f9ffed"
          fillRule="evenodd"
          d="M7 56H13V57H14V61H6V57H7ZM9 58V60H12V58Z"
        />

        <g className="sales-head">
          {/* Pointed ears, whiskers and gold frames */}
          <path d="M14 3H17V5H20V7H22V9H32V7H34V5H37V3H40V15H42V17H45V24H42V27H39V29H35V31H22V29H18V26H14V22H12V14H14Z" />
          <path
            fill="#303c55"
            d="M16 7H18V9H21V11H34V9H36V7H38V14H34V13H25V15H21V19H16ZM20 24H25V27H32V29H23V27H20Z"
          />
          <path
            fill="#ff9875"
            d="M16 7H18V9H20V11H16ZM36 9H37V7H38V12H34V11H36ZM41 21H45V23H43V24H41Z"
          />
          <path
            fill="#ffcb45"
            fillRule="evenodd"
            d="M25 15H35V16H38V15H43V22H38V18H35V22H25V18H20V16H25ZM27 17V20H33V17ZM39 17V20H42V17Z"
          />
          <path
            className="sales-eyes"
            fill="#f9ffed"
            d="M30 17H32V20H30ZM40 17H42V20H40Z"
          />
          <path
            fill="#b4c6dd"
            d="M28 23H35V24H28ZM30 26H36V27H30ZM38 25H41V26H38Z"
          />

          {/* Red handset and the paw holding it */}
          <path d="M9 13H11V11H20V13H22V19H20V21H16V24H20V23H24V25H27V32H24V34H16V32H12V29H9V26H7V16H9Z" />
          <path
            fill="#ff572d"
            d="M11 14H13V13H19V14H20V18H18V19H14V25H17V27H21V25H23V27H25V31H22V32H17V30H13V27H11V24H9V16H11Z"
          />
          <path
            fill="#ffb770"
            d="M11 15H13V14H17V15H14V16H12V18H10V16H11ZM21 27H23V29H21Z"
          />
          <path d="M9 20H15V22H17V28H19V30H23V37H18V35H15V31H12V29H9V27H8V21H9Z" />
          <path fill="#465576" d="M10 22H15V24H11V25H15V27H10Z" />
          <path fill="#f9ffed" d="M14 29H17V31H19V33H16V31H14Z" />
          <path fill="#08746b" d="M19 32H22V36H19Z" />
        </g>
        <g className="phone-impact" opacity="0">
          <path
            fill="#ffe556"
            d="M49 2H51V6H53V9H51V7H49ZM54 5H56V12H54ZM44 8H47V10H50V12H47V11H44Z"
          />
          <path fill="#ff572d" d="M53 13H56V16H53ZM49 12H52V14H49Z" />
        </g>
      </svg>
    </section>
  );
}
