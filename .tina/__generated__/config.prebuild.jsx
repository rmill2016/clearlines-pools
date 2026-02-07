// .tina/config.ts
import { defineStaticConfig } from "tinacms";
var branch = process.env.HEAD || process.env.VERCEL_GIT_COMMIT_REF || "main";
var heroBlock = {
  name: "heroBlock",
  label: "Hero Block",
  fields: [
    {
      name: "background",
      label: "Background",
      type: "image"
    },
    {
      name: "content",
      label: "Content",
      type: "rich-text"
    }
  ]
};
var config_default = defineStaticConfig({
  branch,
  clientId: null,
  // Get this from tina.io
  token: null,
  // Get this from tina.io
  build: {
    outputFolder: "admin",
    publicFolder: "public"
  },
  media: {
    tina: {
      mediaRoot: "/src/assets/",
      publicFolder: ""
    }
  },
  schema: {
    collections: [
      {
        name: "pages",
        label: "Pages",
        path: "content/pages",
        ui: {
          allowedActions: {
            create: true,
            delete: true
          },
          router: ({ document }) => {
            if (document._sys.filename === "home" || document._sys.filename === "homepage") {
              return "/";
            }
            return void 0;
          }
        },
        fields: [
          {
            name: "seo",
            label: "SEO Metadata",
            description: "This is where the on-page SEO of the site may be changed, on a per-page basis.",
            type: "object",
            fields: [
              {
                name: "title",
                label: "Title",
                type: "string",
                description: "SEO Title"
              },
              {
                name: "description",
                label: "Description",
                type: "string",
                description: "SEO Description"
              },
              {
                name: "keywords",
                label: "Keywords",
                type: "object",
                list: true,
                description: "SEO Keywords",
                ui: {
                  itemProps: (item) => {
                    return { label: item.word };
                  }
                },
                fields: [
                  {
                    name: "word",
                    label: "Word",
                    type: "string"
                  }
                ]
              },
              {
                name: "image",
                label: "Social Image",
                type: "image",
                description: "Image for social sharing"
              }
            ]
          },
          {
            name: "preloadImage",
            label: "Preload Image",
            description: "This is used for optimizing page speed and preloading images that are 'above the fold'",
            type: "image"
          },
          {
            type: "object",
            list: true,
            name: "blocks",
            label: "Sections",
            ui: {
              visualSelector: true
            },
            description: "Used for the sections of each site page",
            templates: [heroBlock],
            searchable: true
          }
        ]
      },
      {
        name: "layout",
        label: "Layout",
        path: "content/layout",
        ui: {
          allowedActions: {
            create: true,
            delete: true
          }
        },
        fields: [
          {
            name: "header",
            label: "Header",
            type: "object",
            ui: {
              visualSelector: true
            },
            fields: [
              {
                name: "logo",
                label: "Logo",
                type: "image"
              },
              {
                name: "links",
                label: "Links",
                list: true,
                type: "object",
                ui: {
                  itemProps(item) {
                    return { label: item.text };
                  }
                },
                fields: [
                  {
                    name: "text",
                    label: "Text",
                    type: "string",
                    isTitle: true,
                    required: true
                  },
                  {
                    name: "linkto",
                    label: "Link To",
                    description: "use '/xyz' for linking pages in site or https for external page",
                    type: "string"
                  }
                ]
              },
              {
                name: "cta",
                label: "Call to Action Button",
                type: "object",
                fields: [
                  {
                    name: "text",
                    label: "Text",
                    type: "string"
                  },
                  {
                    name: "linkto",
                    label: "Link To",
                    description: "use '/xyz' for linking pages in site or https for external page",
                    type: "string"
                  }
                ]
              }
            ]
          },
          {
            name: "footer",
            label: "Footer",
            type: "object",
            ui: {
              visualSelector: true
            },
            fields: [
              {
                name: "logo",
                label: "Logo",
                type: "image"
              },
              {
                name: "contactInfo",
                label: "Contact Information",
                type: "object",
                list: true,
                ui: {
                  itemProps(item) {
                    return { label: item.title };
                  }
                },
                fields: [
                  {
                    name: "title",
                    label: "Title",
                    type: "string"
                  },
                  {
                    name: "description",
                    label: "Description",
                    type: "string"
                  }
                ]
              },
              {
                name: "slogan",
                label: "Slogan",
                type: "rich-text"
              }
            ]
          }
        ]
      }
    ]
  }
});
export {
  config_default as default
};
