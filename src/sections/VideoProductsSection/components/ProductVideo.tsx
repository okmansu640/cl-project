export const ProductVideo = () => {
  return (
    <div className="aspect-video caret-transparent col-end-7 col-start-1 min-h-[auto] min-w-[auto] outline-[3px] no-underline overflow-hidden rounded-xl">
      <div className="caret-transparent h-full outline-[3px] no-underline">
        <div className="caret-transparent h-full outline-[3px] no-underline">
          <iframe
            src="https://www.youtube.com/embed/IYvR0OSwitI?controls=0&autoplay=1&mute=1&loop=1&playlist=IYvR0OSwitI"
            className="caret-transparent inline h-full outline-[3px] no-underline align-baseline w-full"
          ></iframe>
          <iframe
            src="https://player.vimeo.com/video/IYvR0OSwitI?title=0&byline=0&portrait=0&autoplay=1&muted=1&loop=1&transparent=0"
            className="caret-transparent hidden h-full outline-[3px] no-underline align-baseline w-full"
          ></iframe>
        </div>
      </div>
    </div>
  );
};
