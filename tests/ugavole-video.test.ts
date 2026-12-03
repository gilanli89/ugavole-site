import assert from "node:assert/strict";
import { test } from "node:test";
import { cornerstoneThumbnailUrl, cornerstoneVideo, cornerstoneVideoSchema, cornerstoneVideoSitemapEntry, cornerstoneVideoUrl, ugavoleVideoPath, ugavoleVideos } from "../src/lib/ugavole-videos";

test("the verified original has exactly one watch URL and retains other gallery anchors", () => {
  assert.equal(cornerstoneVideo.videoId, "CQQqPg3xSmo");
  assert.equal(new URL(cornerstoneVideo.originalUrl).searchParams.get("v"), cornerstoneVideo.videoId);
  assert.equal(new URL(cornerstoneVideo.embedUrl).pathname, `/embed/${cornerstoneVideo.videoId}`);
  assert.equal(ugavoleVideoPath(cornerstoneVideo.videoId), "/videolar/kibris-kelimeleri-kibris-sivesi");
  assert.equal(ugavoleVideoPath("PSinC8ZKKoc"), "/videolar#video-PSinC8ZKKoc");
  assert.equal(ugavoleVideos.filter((record) => record.videoId === cornerstoneVideo.videoId).length, 1);
});

test("video JSON-LD and sitemap expose the same watch canonical, player, poster and source date", () => {
  const schema = cornerstoneVideoSchema();
  const sitemap = cornerstoneVideoSitemapEntry();
  const item = sitemap.videos[0];
  assert.equal(schema["@type"], "VideoObject");
  assert.equal(schema.mainEntityOfPage["@id"], cornerstoneVideoUrl);
  assert.equal(schema.url, sitemap.url);
  assert.deepEqual(schema.thumbnailUrl, [cornerstoneThumbnailUrl]);
  assert.equal(item.thumbnail_loc, schema.thumbnailUrl[0]);
  assert.equal(item.player_loc, schema.embedUrl);
  assert.equal(item.publication_date, schema.uploadDate);
  assert.equal(item.duration, 205);
  assert.equal(schema.duration, "PT3M25S");
  assert.ok(!Object.hasOwn(schema, "contentUrl"), "No video file URL is claimed for a YouTube embed");
});
