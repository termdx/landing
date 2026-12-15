export default function Monitors() {
  return (
    <>
      <svg
        className="work-screen editor"
        viewBox="0 0 21 13"
        shapeRendering="crispEdges"
        aria-hidden="true"
      >
        <path
          fill="#bafd66"
          d="M2 2H8V3H2ZM5 5H12V6H5ZM5 7H10V8H5ZM2 10H5V11H2Z"
        />
        <path fill="#ff7548" d="M9 2H15V3H9ZM13 5H18V6H13ZM11 7H16V8H11Z" />
        <g className="typed-line">
          <path fill="#f9ffed" d="M7 10H16V11H7Z" />
        </g>
        <path className="editor-cursor" fill="#ffe556" d="M7 9H9V11H7Z" />
      </svg>
      <svg
        className="work-screen build"
        viewBox="0 0 21 13"
        shapeRendering="crispEdges"
        aria-hidden="true"
      >
        <g className="build-running">
          <path
            fill="#73dbcc"
            d="M2 2H4V3H6V5H4V6H2V5H3V3H2ZM8 5H14V6H8ZM2 8H19V11H2Z"
          />
          <path className="build-progress" fill="#bafd66" d="M2 8H19V11H2Z" />
        </g>
        <path
          className="build-done"
          fill="#bafd66"
          d="M4 6H7V8H9V6H11V4H13V2H16V5H14V7H12V9H10V11H8V10H6V8H4Z"
        />
      </svg>
    </>
  );
}
