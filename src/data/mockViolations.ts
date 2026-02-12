import { PageScanResult } from "@/types/violations";

export const mockScanData: PageScanResult[] = [
  {
    url: "https://cityofsaline.org/",
    status: "complete",
    error: null,
    violations: [
      {
        id: "aria-allowed-role",
        impact: "minor",
        description: "Ensures role attribute has an appropriate value for the element",
        help: "ARIA role should be appropriate for the element",
        helpUrl: "https://dequeuniversity.com/rules/axe/4.8/aria-allowed-role?application=axeAPI",
        nodes: [
          {
            target: ["#tns2-item0 > .qlink[target=\"_blank\"][rel=\"noopener\"] > .qlink-outer-circle > .qlink-inner-circle > .qlink-icon[alt=\"qlink-icon-2\"][role=\"presentation\"]"],
            html: "<img class=\"qlink-icon\" src=\"qucklinks/qlink-icon-2.png?t=202305171415290\" alt=\"qlink-icon-2\" role=\"presentation\">",
            failureSummary: "Fix any of the following: ARIA role presentation is not allowed for given element",
            any: [
              {
                id: "aria-allowed-role",
                message: "ARIA role presentation is not allowed for given element"
              }
            ],
            all: [],
            none: []
          },
          {
            target: ["#tns2-item1 > .qlink[target=\"_blank\"][rel=\"noopener\"] > .qlink-outer-circle > .qlink-inner-circle > .qlink-icon[alt=\"qlink-icon-3\"][role=\"presentation\"]"],
            html: "<img class=\"qlink-icon\" src=\"qucklinks/qlink-icon-3.png?t=202405171350230\" alt=\"qlink-icon-3\" role=\"presentation\">",
            failureSummary: "Fix any of the following: ARIA role presentation is not allowed for given element",
            any: [
              {
                id: "aria-allowed-role",
                message: "ARIA role presentation is not allowed for given element"
              }
            ],
            all: [],
            none: []
          },
          {
            target: ["#tns2-item2 > .qlink[target=\"_self\"] > .qlink-outer-circle > .qlink-inner-circle > .qlink-icon[alt=\"qlink-icon-3\"][role=\"presentation\"]"],
            html: "<img class=\"qlink-icon\" src=\"qucklinks/qlink-icon-3.png?t=202405171350230\" alt=\"qlink-icon-3\" role=\"presentation\">",
            failureSummary: "Fix any of the following: ARIA role presentation is not allowed for given element",
            any: [
              {
                id: "aria-allowed-role",
                message: "ARIA role presentation is not allowed for given element"
              }
            ],
            all: [],
            none: []
          },
          {
            target: ["#tns2-item3 > .qlink[target=\"_blank\"][rel=\"noopener\"] > .qlink-outer-circle > .qlink-inner-circle > .qlink-icon[alt=\"qlink-icon-3\"][role=\"presentation\"]"],
            html: "<img class=\"qlink-icon\" src=\"qucklinks/qlink-icon-3.png?t=202405171350230\" alt=\"qlink-icon-3\" role=\"presentation\">",
            failureSummary: "Fix any of the following: ARIA role presentation is not allowed for given element",
            any: [
              {
                id: "aria-allowed-role",
                message: "ARIA role presentation is not allowed for given element"
              }
            ],
            all: [],
            none: []
          },
          {
            target: ["#tns2-item4 > .qlink[target=\"_self\"] > .qlink-outer-circle > .qlink-inner-circle > .qlink-icon[alt=\"qlink-icon-4\"][role=\"presentation\"]"],
            html: "<img class=\"qlink-icon\" src=\"quicklinks/qlink-icon-4.png?t=202112221141090\" alt=\"qlink-icon-4\" role=\"presentation\">",
            failureSummary: "Fix any of the following: ARIA role presentation is not allowed for given element",
            any: [
              {
                id: "aria-allowed-role",
                message: "ARIA role presentation is not allowed for given element"
              }
            ],
            all: [],
            none: []
          }
        ]
      },
      {
        id: "aria-prohibited-attr",
        impact: "serious",
        description: "Ensures ARIA attributes are not prohibited for an element's role",
        help: "Elements must only use permitted ARIA attributes",
        helpUrl: "https://dequeuniversity.com/rules/axe/4.8/aria-prohibited-attr?application=axeAPI",
        nodes: [
          {
            target: ["#tns2-ow > .tns-controls[aria-label=\"Carousel Navigation\"]"],
            html: "<div class=\"tns-controls\" aria-label=\"Carousel Navigation\" tabindex=\"0\">",
            failureSummary: "Fix all of the following: aria-label attribute cannot be used on a div with no valid role attribute.",
            any: [],
            all: [],
            none: [
              {
                id: "aria-prohibited-attr",
                message: "aria-label attribute cannot be used on a div with no valid role attribute."
              }
            ]
          },
          {
            target: ["#tns3-ow > .tns-controls[aria-label=\"Carousel Navigation\"]"],
            html: "<div class=\"tns-controls\" aria-label=\"Carousel Navigation\" tabindex=\"0\">",
            failureSummary: "Fix all of the following: aria-label attribute cannot be used on a div with no valid role attribute.",
            any: [],
            all: [],
            none: [
              {
                id: "aria-prohibited-attr",
                message: "aria-label attribute cannot be used on a div with no valid role attribute."
              }
            ]
          }
        ]
      },
      {
        id: "button-name",
        impact: "critical",
        description: "Ensures buttons have discernible text",
        help: "Buttons must have discernible text",
        helpUrl: "https://dequeuniversity.com/rules/axe/4.8/button-name?application=axeAPI",
        nodes: [
          {
            target: ["button[data-controls=\"prev\"][aria-controls=\"tns2\"][type=\"button\"]"],
            html: "<button type=\"button\" data-controls=\"prev\" tabindex=\"-1\" aria-controls=\"tns2\"><img alt=\"\" src=\"_assets_/images/qlink-arrow-prev.png\"></button>",
            failureSummary: "Fix any of the following: Element does not have inner text that is visible to screen readers; aria-label attribute does not exist or is empty; aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty; Element has no title attribute; Element's default semantics were not overridden with role=\"none\" or role=\"presentation\"",
            any: [
              {
                id: "button-has-visible-text",
                message: "Element does not have inner text that is visible to screen readers"
              },
              {
                id: "aria-label",
                message: "aria-label attribute does not exist or is empty"
              },
              {
                id: "aria-labelledby",
                message: "aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty"
              },
              {
                id: "non-empty-title",
                message: "Element has no title attribute"
              },
              {
                id: "presentational-role",
                message: "Element's default semantics were not overridden with role=\"none\" or role=\"presentation\""
              }
            ],
            all: [],
            none: []
          },
          {
            target: ["button[data-controls=\"next\"][aria-controls=\"tns2\"][type=\"button\"]"],
            html: "<button type=\"button\" data-controls=\"next\" tabindex=\"-1\" aria-controls=\"tns2\"><img alt=\"\" src=\"_assets_/images/qlink-arrow-next.png\"></button>",
            failureSummary: "Fix any of the following: Element does not have inner text that is visible to screen readers; aria-label attribute does not exist or is empty; aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty; Element has no title attribute; Element's default semantics were not overridden with role=\"none\" or role=\"presentation\"",
            any: [
              {
                id: "button-has-visible-text",
                message: "Element does not have inner text that is visible to screen readers"
              },
              {
                id: "aria-label",
                message: "aria-label attribute does not exist or is empty"
              },
              {
                id: "aria-labelledby",
                message: "aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty"
              },
              {
                id: "non-empty-title",
                message: "Element has no title attribute"
              },
              {
                id: "presentational-role",
                message: "Element's default semantics were not overridden with role=\"none\" or role=\"presentation\""
              }
            ],
            all: [],
            none: []
          },
          {
            target: ["button[data-controls=\"prev\"][aria-controls=\"tns3\"][type=\"button\"]"],
            html: "<button type=\"button\" data-controls=\"prev\" tabindex=\"-1\" aria-controls=\"tns3\"><img alt=\"\" src=\"_assets_/images/qlink-arrow-prev.png\"></button>",
            failureSummary: "Fix any of the following: Element does not have inner text that is visible to screen readers; aria-label attribute does not exist or is empty; aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty; Element has no title attribute; Element's default semantics were not overridden with role=\"none\" or role=\"presentation\"",
            any: [
              {
                id: "button-has-visible-text",
                message: "Element does not have inner text that is visible to screen readers"
              },
              {
                id: "aria-label",
                message: "aria-label attribute does not exist or is empty"
              },
              {
                id: "aria-labelledby",
                message: "aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty"
              },
              {
                id: "non-empty-title",
                message: "Element has no title attribute"
              },
              {
                id: "presentational-role",
                message: "Element's default semantics were not overridden with role=\"none\" or role=\"presentation\""
              }
            ],
            all: [],
            none: []
          },
          {
            target: ["button[data-controls=\"next\"][aria-controls=\"tns3\"][type=\"button\"]"],
            html: "<button type=\"button\" data-controls=\"next\" tabindex=\"-1\" aria-controls=\"tns3\"><img alt=\"\" src=\"_assets_/images/qlink-arrow-next.png\"></button>",
            failureSummary: "Fix any of the following: Element does not have inner text that is visible to screen readers; aria-label attribute does not exist or is empty; aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty; Element has no title attribute; Element's default semantics were not overridden with role=\"none\" or role=\"presentation\"",
            any: [
              {
                id: "button-has-visible-text",
                message: "Element does not have inner text that is visible to screen readers"
              },
              {
                id: "aria-label",
                message: "aria-label attribute does not exist or is empty"
              },
              {
                id: "aria-labelledby",
                message: "aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty"
              },
              {
                id: "non-empty-title",
                message: "Element has no title attribute"
              },
              {
                id: "presentational-role",
                message: "Element's default semantics were not overridden with role=\"none\" or role=\"presentation\""
              }
            ],
            all: [],
            none: []
          }
        ]
      },
      {
        id: "frame-title",
        impact: "serious",
        description: "Ensures <iframe> and <frame> elements have an accessible name",
        help: "Frames must have an accessible name",
        helpUrl: "https://dequeuniversity.com/rules/axe/4.8/frame-title?application=axeAPI",
        nodes: [
          {
            target: ["iframe[name=\"votingFrame\"]"],
            html: "<iframe name=\"votingFrame\" frameborder=\"0\"></iframe>",
            failureSummary: "Fix any of the following: Element has no title attribute; aria-label attribute does not exist or is empty; aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty; Element's default semantics were not overridden with role=\"none\" or role=\"presentation\"",
            any: [
              {
                id: "non-empty-title",
                message: "Element has no title attribute"
              },
              {
                id: "aria-label",
                message: "aria-label attribute does not exist or is empty"
              },
              {
                id: "aria-labelledby",
                message: "aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty"
              },
              {
                id: "presentational-role",
                message: "Element's default semantics were not overridden with role=\"none\" or role=\"presentation\""
              }
            ],
            all: [],
            none: []
          }
        ]
      },
      {
        id: "label",
        impact: "critical",
        description: "Ensures every form element has a label",
        help: "Form elements must have labels",
        helpUrl: "https://dequeuniversity.com/rules/axe/4.8/label?application=axeAPI",
        nodes: [
          {
            target: ["#goog-gt-votingInputSrcLang"],
            html: "<input type=\"text\" name=\"sl\" id=\"goog-gt-votingInputSrcLang\">",
            failureSummary: "Fix any of the following: Form element does not have an implicit (wrapped) <label>; Form element does not have an explicit <label>; aria-label attribute does not exist or is empty; aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty; Element has no title attribute; Element has no placeholder attribute; Element's default semantics were not overridden with role=\"none\" or role=\"presentation\"",
            any: [
              {
                id: "implicit-label",
                message: "Form element does not have an implicit (wrapped) <label>"
              },
              {
                id: "explicit-label",
                message: "Form element does not have an explicit <label>"
              },
              {
                id: "aria-label",
                message: "aria-label attribute does not exist or is empty"
              },
              {
                id: "aria-labelledby",
                message: "aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty"
              },
              {
                id: "non-empty-title",
                message: "Element has no title attribute"
              },
              {
                id: "non-empty-placeholder",
                message: "Element has no placeholder attribute"
              },
              {
                id: "presentational-role",
                message: "Element's default semantics were not overridden with role=\"none\" or role=\"presentation\""
              }
            ],
            all: [],
            none: []
          }
        ]
      }
    ]
  }
];
