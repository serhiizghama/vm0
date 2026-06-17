import { describe, expect, it } from "vitest";
import {
  VIDEO_TEMPLATE_ITEMS,
  findVideoTemplateItem,
} from "../video-template-items";
import {
  findVideoTemplate,
  selectResourceCandidates,
} from "../resource-registry";

describe("video template items", () => {
  it("resolve every video template against the resource registry", () => {
    for (const item of VIDEO_TEMPLATE_ITEMS) {
      const template = findVideoTemplate(item.id);

      expect(template, item.id).toBeDefined();
      expect(template?.kind).toBe("video-template");
      expect(template?.source.repo).toBe("vm0-ai/vm0-skills");
      expect(template?.source.ref).toBe("main");
      expect(template?.source.path).toBe(item.sourcePath);
    }
  });

  it("exposes video templates through the candidate slice", () => {
    const { videoTemplates } = selectResourceCandidates().candidates;

    expect(videoTemplates).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          id: "video-template:tech-minimalist-reveal",
          kind: "video-template",
          source: expect.objectContaining({
            path: "video-template/tech-minimalist-reveal",
          }),
        }),
      ]),
    );
  });

  it("resolves historical video template ids", () => {
    expect(findVideoTemplateItem("tech-minimalist-reveal")?.id).toBe(
      "video-template:tech-minimalist-reveal",
    );
    expect(findVideoTemplateItem("imax-epic-cinematic")?.id).toBe(
      "video-template:epic-grandeur",
    );
    expect(findVideoTemplateItem("luxury-watch-product")?.id).toBe(
      "video-template:luxury-product",
    );
    expect(findVideoTemplateItem("athletic-motivation")?.id).toBe(
      "video-template:sports-performance-ad",
    );
  });
});
