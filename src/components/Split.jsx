import { Fragment } from 'react';

/**
 * Splits a heading into words for the 3D "flip up" reveal (see `.sw` in styles.css).
 * Screen readers get the plain sentence; the animated word pieces are hidden from them.
 * The words animate when the nearest `.rv` parent scrolls into view.
 */
export function Split({ children }) {
  const text = String(children);
  const words = text.split(' ');
  return (
    <>
      <span className="sr">{text}</span>
      <span className="sw" aria-hidden="true">
        {words.map((w, i) => (
          <Fragment key={i}>{i > 0 && ' '}<span style={{ '--i': i }}><span>{w}</span></span></Fragment>
        ))}
      </span>
    </>
  );
}
