import { createContext, useContext, useEffect, useState } from "react";
import { Tweet } from "react-twitter-widgets";
import cls from "./styles.module.css";

export const ImagePreviewContext = createContext({
  setImage() {},
  image: "",
  tweetId: null,
  setTweetId() {},
});

export const ImagePreviewProvider = ({ children }) => {
  const [image, setImage] = useState(null);
  const [tweetId, setTweetId] = useState(null);

  const close = () => {
    setImage(null);
    setTweetId(null);
  };

  return (
    <ImagePreviewContext.Provider
      value={{
        image,
        setImage,
        tweetId,
        setTweetId,
        close,
      }}
    >
      {children}
    </ImagePreviewContext.Provider>
  );
};

const ImagePreview = () => {
  const { image, tweetId, close } = useContext(ImagePreviewContext);
  const [tweetLoading, setTweetLoading] = useState(true);

  useEffect(() => {
    setTweetLoading(true);
  }, [tweetId]);

  if (!image && !tweetId) return null;

  return (
    <div className={cls.wrapper} onClick={close}>
      {tweetId ? (
        <div className={cls.tweetWrapper}>
          {tweetLoading && <div className={cls.tweetLoading}>Loading tweet...</div>}
          <Tweet
            tweetId={tweetId}
            options={{ width: 500, maxWith: 500, theme: "dark" }}
            onLoad={() => setTweetLoading(false)}
          />
        </div>
      ) : (
        <img className={cls.image} src={image} alt="" />
      )}
      <div className={cls.mask} />
    </div>
  );
};

export default ImagePreview;
