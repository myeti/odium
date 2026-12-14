export default function Truncate() {
  return (
    <>
      <p className="text truncate">
        Truncated: a long single line that ends with an ellipsis when it runs out of room in its container, whatever its
        length, instead of wrapping onto a second line.
      </p>
      <p
        className="text strong truncate"
        title="Annual budget review, finance and operations, second draft, with comments"
      >
        Annual budget review, finance and operations, second draft, with comments from the board and the auditors
      </p>
    </>
  )
}
