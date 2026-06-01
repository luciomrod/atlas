import { VideoSection } from "@/components/VideoSection";
import { STATEMENT, MEDIA } from "@/constants/content";

export function VideoStatement() {
  return (
    <VideoSection
      videoSrc={MEDIA.statementVideo}
      poster={MEDIA.statementPoster}
      eyebrow={STATEMENT.eyebrow}
      heading={STATEMENT.heading}
      body={STATEMENT.body}
    />
  );
}
