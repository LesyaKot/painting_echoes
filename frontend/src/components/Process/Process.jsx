import fallprep from '../../../public/video/fallprep.mp4';
import process2 from '../../../public/video/process2.mp4';
import paint from '../../../public/video/paint.mp4';
import clay from '../../../public/video/clay.mp4';
import css from './Process.module.css';

export default function Process() {
  return (
    <div className={css.wrap}>
      <div className={css.wrapPart}>
        <video
          src={paint}
          controls
          muted
          loop
          playsInline
          className={css.video}
        />

        <p className={css.text}>
          Painting for me is a dialogue with silence. Every brushstroke is a
          step inward, where colors become feelings.
        </p>
      </div>

      <div className={css.wrapPart}>
        <video
          src={process2}
          controls
          muted
          loop
          playsInline
          className={css.video}
        />

        <p className={css.text}>
          Art is how warm, carefree summers find their way back to me.
        </p>
      </div>

      <div className={css.wrapPart}>
        <video
          src={fallprep}
          controls
          muted
          loop
          playsInline
          className={css.video}
        />

        <p className={css.text}>
          Creativity sparks joy. Crafting my own autumn mood.
        </p>
      </div>

      <div className={css.wrapPart}>
        <video
          src={clay}
          controls
          muted
          loop
          playsInline
          className={css.video}
        />

        <p className={css.text}>
          This is what a perfect evening looks like: peace, clay, and a spark of
          inspiration.
        </p>
      </div>
    </div>
  );
}
