/**
 * The one continuous defocused night-city ground behind the whole home page.
 * All behaviour lives in .bokeh-field in index.css — this is just the element.
 *
 * Every section on the home page must keep a transparent background or it will
 * hide this.
 */
export default function BokehField() {
  return <div className="bokeh-field" aria-hidden="true" />;
}
