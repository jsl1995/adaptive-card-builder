const Templates = {
  list: [
    // ── General ──────────────────────────────────────────────
    {
      name: "Hero Card",
      category: "General",
      card: {
        type: "AdaptiveCard",
        $schema: "http://adaptivecards.io/schemas/adaptive-card.json",
        version: "1.5",
        body: [
          {
            type: "Image",
            url: "https://adaptivecards.io/content/cats/3.png",
            size: "stretch",
            altText: "Hero banner image"
          },
          {
            type: "TextBlock",
            text: "Welcome to Adaptive Cards",
            size: "large",
            weight: "bolder",
            wrap: true
          },
          {
            type: "TextBlock",
            text: "Build beautiful, interactive card-based UI for your apps and bots.",
            wrap: true,
            spacing: "small"
          }
        ],
        actions: [
          { type: "Action.OpenUrl", title: "Learn More", url: "https://adaptivecards.io" },
          { type: "Action.Submit", title: "Get Started" }
        ]
      }
    },
    {
      name: "Thumbnail Card",
      category: "General",
      card: {
        type: "AdaptiveCard",
        $schema: "http://adaptivecards.io/schemas/adaptive-card.json",
        version: "1.5",
        body: [
          {
            type: "ColumnSet",
            columns: [
              {
                type: "Column",
                width: "auto",
                items: [
                  {
                    type: "Image",
                    url: "https://adaptivecards.io/content/cats/1.png",
                    size: "medium",
                    style: "person"
                  }
                ]
              },
              {
                type: "Column",
                width: "stretch",
                items: [
                  { type: "TextBlock", text: "John Doe", weight: "bolder", wrap: true },
                  { type: "TextBlock", text: "Software Engineer", spacing: "none", isSubtle: true, wrap: true },
                  { type: "TextBlock", text: "john.doe@example.com", spacing: "none", size: "small", wrap: true }
                ]
              }
            ]
          }
        ],
        actions: [
          { type: "Action.OpenUrl", title: "View Profile", url: "https://example.com" },
          { type: "Action.Submit", title: "Send Message" }
        ]
      }
    },
    {
      name: "Weather Card",
      category: "General",
      card: {
        type: "AdaptiveCard",
        $schema: "http://adaptivecards.io/schemas/adaptive-card.json",
        version: "1.5",
        body: [
          {
            type: "TextBlock",
            text: "Seattle, WA",
            size: "large",
            weight: "bolder"
          },
          {
            type: "ColumnSet",
            columns: [
              {
                type: "Column",
                width: "auto",
                items: [
                  {
                    type: "Image",
                    url: "https://messagecardplayground.azurewebsites.net/assets/Mostly%20Cloudy-Square.png",
                    size: "small",
                    altText: "Cloudy"
                  }
                ]
              },
              {
                type: "Column",
                width: "auto",
                items: [
                  { type: "TextBlock", text: "63", size: "extraLarge", spacing: "none" }
                ]
              },
              {
                type: "Column",
                width: "stretch",
                items: [
                  { type: "TextBlock", text: "\u00b0F", weight: "bolder", spacing: "small" },
                  { type: "TextBlock", text: "Mostly Cloudy", spacing: "none", size: "small" }
                ]
              }
            ]
          },
          {
            type: "FactSet",
            facts: [
              { title: "Humidity", value: "72%" },
              { title: "Wind", value: "8 mph NW" },
              { title: "High / Low", value: "68\u00b0 / 54\u00b0" }
            ]
          }
        ]
      }
    },
    {
      name: "Input Form",
      category: "General",
      card: {
        type: "AdaptiveCard",
        $schema: "http://adaptivecards.io/schemas/adaptive-card.json",
        version: "1.5",
        body: [
          {
            type: "TextBlock",
            text: "Feedback Form",
            size: "large",
            weight: "bolder"
          },
          {
            type: "Input.Text",
            id: "name",
            label: "Your Name",
            placeholder: "Enter your name",
            isRequired: true,
            errorMessage: "Name is required"
          },
          {
            type: "Input.Date",
            id: "date",
            label: "Date"
          },
          {
            type: "Input.ChoiceSet",
            id: "rating",
            label: "Rating",
            style: "compact",
            value: "3",
            choices: [
              { title: "Excellent", value: "5" },
              { title: "Good", value: "4" },
              { title: "Average", value: "3" },
              { title: "Poor", value: "2" },
              { title: "Very Poor", value: "1" }
            ]
          },
          {
            type: "Input.Text",
            id: "comments",
            label: "Comments",
            placeholder: "Share your thoughts...",
            isMultiline: true
          },
          {
            type: "Input.Toggle",
            id: "subscribe",
            title: "Subscribe to updates",
            value: "false"
          }
        ],
        actions: [
          { type: "Action.Submit", title: "Submit" }
        ]
      }
    },
    {
      name: "Fact Set",
      category: "General",
      card: {
        type: "AdaptiveCard",
        $schema: "http://adaptivecards.io/schemas/adaptive-card.json",
        version: "1.5",
        body: [
          {
            type: "TextBlock",
            text: "Order Confirmation",
            size: "large",
            weight: "bolder"
          },
          {
            type: "TextBlock",
            text: "Thank you for your order!",
            wrap: true,
            spacing: "small"
          },
          {
            type: "FactSet",
            facts: [
              { title: "Order Number", value: "#ORD-2024-8742" },
              { title: "Date", value: "January 15, 2025" },
              { title: "Item", value: "Wireless Headphones" },
              { title: "Quantity", value: "1" },
              { title: "Total", value: "$79.99" },
              { title: "Status", value: "Processing" }
            ]
          },
          {
            type: "TextBlock",
            text: "Estimated delivery: January 20, 2025",
            size: "small",
            isSubtle: true,
            wrap: true,
            spacing: "medium"
          }
        ],
        actions: [
          { type: "Action.OpenUrl", title: "Track Order", url: "https://example.com/track" }
        ]
      }
    },

    // ── Copilot Studio: Agent Responses ──────────────────────
    {
      name: "Agent Greeting",
      category: "Copilot Responses",
      card: {
        type: "AdaptiveCard",
        $schema: "http://adaptivecards.io/schemas/adaptive-card.json",
        version: "1.5",
        body: [
          {
            type: "ColumnSet",
            columns: [
              {
                type: "Column",
                width: "auto",
                items: [
                  {
                    type: "Image",
                    url: "https://learn.microsoft.com/en-us/power-virtual-agents/media/copilot-studio-bot-icon.png",
                    size: "small",
                    style: "person",
                    altText: "Agent avatar"
                  }
                ]
              },
              {
                type: "Column",
                width: "stretch",
                verticalContentAlignment: "center",
                items: [
                  {
                    type: "TextBlock",
                    text: "Hi! I'm your Copilot assistant.",
                    weight: "bolder",
                    size: "medium",
                    wrap: true
                  }
                ]
              }
            ]
          },
          {
            type: "TextBlock",
            text: "I can help you with a variety of tasks. Choose a topic below or type your question.",
            wrap: true,
            spacing: "small"
          },
          {
            type: "TextBlock",
            text: "Popular topics:",
            weight: "bolder",
            spacing: "medium",
            size: "small"
          }
        ],
        actions: [
          { type: "Action.Submit", title: "Check order status", data: { topic: "order_status" } },
          { type: "Action.Submit", title: "IT support", data: { topic: "it_support" } },
          { type: "Action.Submit", title: "HR questions", data: { topic: "hr" } },
          { type: "Action.Submit", title: "Something else", data: { topic: "other" } }
        ]
      }
    },
    {
      name: "Copilot Info Response",
      category: "Copilot Responses",
      card: {
        type: "AdaptiveCard",
        $schema: "http://adaptivecards.io/schemas/adaptive-card.json",
        version: "1.5",
        body: [
          {
            type: "TextBlock",
            text: "Here's what I found:",
            weight: "bolder",
            size: "medium",
            wrap: true
          },
          {
            type: "Container",
            style: "emphasis",
            items: [
              {
                type: "TextBlock",
                text: "Your next meeting is **Project Review** at **2:00 PM** in Conference Room B.",
                wrap: true
              },
              {
                type: "FactSet",
                facts: [
                  { title: "Organizer", value: "Jane Smith" },
                  { title: "Duration", value: "45 minutes" },
                  { title: "Attendees", value: "5 people" }
                ]
              }
            ]
          },
          {
            type: "TextBlock",
            text: "Would you like me to do anything else?",
            wrap: true,
            spacing: "medium",
            isSubtle: true
          }
        ],
        actions: [
          { type: "Action.Submit", title: "Join Meeting", data: { action: "join" } },
          { type: "Action.Submit", title: "Reschedule", data: { action: "reschedule" } },
          { type: "Action.Submit", title: "Cancel Meeting", data: { action: "cancel" } }
        ]
      }
    },
    {
      name: "Disambiguation / Did You Mean",
      category: "Copilot Responses",
      card: {
        type: "AdaptiveCard",
        $schema: "http://adaptivecards.io/schemas/adaptive-card.json",
        version: "1.5",
        body: [
          {
            type: "TextBlock",
            text: "I found a few possible matches. Which one did you mean?",
            wrap: true,
            weight: "bolder"
          },
          {
            type: "Container",
            style: "emphasis",
            spacing: "small",
            items: [
              {
                type: "TextBlock",
                text: "**Password Reset** - Reset your network or application password",
                wrap: true
              }
            ],
            selectAction: { type: "Action.Submit", data: { selection: "password_reset" } }
          },
          {
            type: "Container",
            style: "emphasis",
            spacing: "small",
            items: [
              {
                type: "TextBlock",
                text: "**Account Unlock** - Unlock a locked Active Directory account",
                wrap: true
              }
            ],
            selectAction: { type: "Action.Submit", data: { selection: "account_unlock" } }
          },
          {
            type: "Container",
            style: "emphasis",
            spacing: "small",
            items: [
              {
                type: "TextBlock",
                text: "**MFA Setup** - Configure multi-factor authentication",
                wrap: true
              }
            ],
            selectAction: { type: "Action.Submit", data: { selection: "mfa_setup" } }
          },
          {
            type: "TextBlock",
            text: "Or describe your issue in more detail.",
            wrap: true,
            isSubtle: true,
            spacing: "medium",
            size: "small"
          }
        ]
      }
    },
    {
      name: "Confirmation Prompt",
      category: "Copilot Responses",
      card: {
        type: "AdaptiveCard",
        $schema: "http://adaptivecards.io/schemas/adaptive-card.json",
        version: "1.5",
        body: [
          {
            type: "TextBlock",
            text: "Please confirm the following action:",
            weight: "bolder",
            wrap: true
          },
          {
            type: "Container",
            style: "warning",
            items: [
              {
                type: "FactSet",
                facts: [
                  { title: "Action", value: "Reset password" },
                  { title: "Account", value: "john.doe@contoso.com" },
                  { title: "Method", value: "Email verification" }
                ]
              }
            ]
          },
          {
            type: "TextBlock",
            text: "This action cannot be undone. A temporary password will be sent to the recovery email on file.",
            wrap: true,
            size: "small",
            isSubtle: true,
            spacing: "small"
          }
        ],
        actions: [
          { type: "Action.Submit", title: "Confirm", style: "positive", data: { confirmed: true } },
          { type: "Action.Submit", title: "Cancel", style: "destructive", data: { confirmed: false } }
        ]
      }
    },
    {
      name: "Knowledge Article Result",
      category: "Copilot Responses",
      card: {
        type: "AdaptiveCard",
        $schema: "http://adaptivecards.io/schemas/adaptive-card.json",
        version: "1.5",
        body: [
          {
            type: "TextBlock",
            text: "I found this article that might help:",
            wrap: true,
            isSubtle: true,
            size: "small"
          },
          {
            type: "TextBlock",
            text: "How to Connect to VPN",
            weight: "bolder",
            size: "medium",
            wrap: true,
            color: "accent"
          },
          {
            type: "TextBlock",
            text: "Follow these steps to connect to the corporate VPN from a remote location:",
            wrap: true,
            spacing: "small"
          },
          {
            type: "TextBlock",
            text: "1. Open the **GlobalProtect** app\n2. Enter the portal address: `vpn.contoso.com`\n3. Sign in with your corporate credentials\n4. Click **Connect**",
            wrap: true,
            spacing: "small"
          },
          {
            type: "TextBlock",
            text: "If you're still having trouble, contact the IT Help Desk.",
            wrap: true,
            spacing: "medium",
            isSubtle: true,
            size: "small"
          }
        ],
        actions: [
          { type: "Action.OpenUrl", title: "View Full Article", url: "https://contoso.sharepoint.com/kb/vpn-setup" },
          { type: "Action.Submit", title: "This helped", data: { feedback: "helpful" } },
          { type: "Action.Submit", title: "I need more help", data: { feedback: "escalate" } }
        ]
      }
    },
    {
      name: "Multi-Result List",
      category: "Copilot Responses",
      card: {
        type: "AdaptiveCard",
        $schema: "http://adaptivecards.io/schemas/adaptive-card.json",
        version: "1.5",
        body: [
          {
            type: "TextBlock",
            text: "I found 3 results:",
            weight: "bolder",
            wrap: true
          },
          {
            type: "Container",
            separator: true,
            spacing: "small",
            items: [
              {
                type: "ColumnSet",
                columns: [
                  {
                    type: "Column",
                    width: "stretch",
                    items: [
                      { type: "TextBlock", text: "VPN Connection Guide", weight: "bolder", wrap: true },
                      { type: "TextBlock", text: "Step-by-step instructions for connecting to corporate VPN remotely.", wrap: true, size: "small", isSubtle: true, spacing: "none" }
                    ]
                  },
                  {
                    type: "Column",
                    width: "auto",
                    verticalContentAlignment: "center",
                    items: [
                      { type: "TextBlock", text: "KB-1042", size: "small", color: "accent" }
                    ]
                  }
                ]
              }
            ],
            selectAction: { type: "Action.Submit", data: { articleId: "KB-1042" } }
          },
          {
            type: "Container",
            separator: true,
            spacing: "small",
            items: [
              {
                type: "ColumnSet",
                columns: [
                  {
                    type: "Column",
                    width: "stretch",
                    items: [
                      { type: "TextBlock", text: "VPN Troubleshooting", weight: "bolder", wrap: true },
                      { type: "TextBlock", text: "Common VPN issues and how to resolve them.", wrap: true, size: "small", isSubtle: true, spacing: "none" }
                    ]
                  },
                  {
                    type: "Column",
                    width: "auto",
                    verticalContentAlignment: "center",
                    items: [
                      { type: "TextBlock", text: "KB-1098", size: "small", color: "accent" }
                    ]
                  }
                ]
              }
            ],
            selectAction: { type: "Action.Submit", data: { articleId: "KB-1098" } }
          },
          {
            type: "Container",
            separator: true,
            spacing: "small",
            items: [
              {
                type: "ColumnSet",
                columns: [
                  {
                    type: "Column",
                    width: "stretch",
                    items: [
                      { type: "TextBlock", text: "Network Access Policy", weight: "bolder", wrap: true },
                      { type: "TextBlock", text: "IT security policy for remote network access.", wrap: true, size: "small", isSubtle: true, spacing: "none" }
                    ]
                  },
                  {
                    type: "Column",
                    width: "auto",
                    verticalContentAlignment: "center",
                    items: [
                      { type: "TextBlock", text: "KB-0871", size: "small", color: "accent" }
                    ]
                  }
                ]
              }
            ],
            selectAction: { type: "Action.Submit", data: { articleId: "KB-0871" } }
          }
        ],
        actions: [
          { type: "Action.Submit", title: "None of these helped", data: { action: "escalate" } }
        ]
      }
    },
    {
      name: "Status / Progress Card",
      category: "Copilot Responses",
      card: {
        type: "AdaptiveCard",
        $schema: "http://adaptivecards.io/schemas/adaptive-card.json",
        version: "1.5",
        body: [
          {
            type: "TextBlock",
            text: "Ticket Status",
            weight: "bolder",
            size: "medium",
            wrap: true
          },
          {
            type: "ColumnSet",
            columns: [
              {
                type: "Column",
                width: "stretch",
                items: [
                  { type: "TextBlock", text: "Ticket #INC-4821", weight: "bolder", wrap: true },
                  { type: "TextBlock", text: "VPN not connecting from home office", spacing: "none", isSubtle: true, wrap: true, size: "small" }
                ]
              },
              {
                type: "Column",
                width: "auto",
                verticalContentAlignment: "center",
                items: [
                  {
                    type: "TextBlock",
                    text: "In Progress",
                    color: "warning",
                    weight: "bolder",
                    size: "small"
                  }
                ]
              }
            ]
          },
          {
            type: "FactSet",
            facts: [
              { title: "Opened", value: "Feb 5, 2025 at 9:14 AM" },
              { title: "Priority", value: "High" },
              { title: "Assigned to", value: "Network Support Team" },
              { title: "Last update", value: "Feb 6, 2025 at 2:30 PM" }
            ]
          },
          {
            type: "Container",
            style: "emphasis",
            spacing: "small",
            items: [
              {
                type: "TextBlock",
                text: "**Latest note:** We have identified a configuration issue with the VPN gateway. A fix is being deployed and should be live within the hour.",
                wrap: true,
                size: "small"
              }
            ]
          }
        ],
        actions: [
          { type: "Action.Submit", title: "Add Comment", data: { action: "comment" } },
          { type: "Action.Submit", title: "Escalate", data: { action: "escalate" } },
          { type: "Action.OpenUrl", title: "View in Portal", url: "https://contoso.service-now.com/incident/INC-4821" }
        ]
      }
    },
    {
      name: "Escalation / Live Agent Handoff",
      category: "Copilot Responses",
      card: {
        type: "AdaptiveCard",
        $schema: "http://adaptivecards.io/schemas/adaptive-card.json",
        version: "1.5",
        body: [
          {
            type: "Container",
            style: "attention",
            items: [
              {
                type: "TextBlock",
                text: "I'll connect you with a live agent",
                weight: "bolder",
                size: "medium",
                wrap: true
              }
            ]
          },
          {
            type: "TextBlock",
            text: "It looks like I wasn't able to fully resolve your issue. Let me transfer you to a specialist.",
            wrap: true,
            spacing: "small"
          },
          {
            type: "FactSet",
            facts: [
              { title: "Topic", value: "Billing dispute" },
              { title: "Reference", value: "#CHAT-29471" },
              { title: "Queue", value: "Billing Support" },
              { title: "Est. wait", value: "~3 minutes" }
            ]
          },
          {
            type: "TextBlock",
            text: "A summary of our conversation will be shared with the agent so you won't need to repeat yourself.",
            wrap: true,
            size: "small",
            isSubtle: true,
            spacing: "small"
          }
        ],
        actions: [
          { type: "Action.Submit", title: "Connect me now", style: "positive", data: { action: "escalate_confirm" } },
          { type: "Action.Submit", title: "No thanks, I'll try again", data: { action: "escalate_cancel" } }
        ]
      }
    },
    {
      name: "Approval Request",
      category: "Copilot Responses",
      card: {
        type: "AdaptiveCard",
        $schema: "http://adaptivecards.io/schemas/adaptive-card.json",
        version: "1.5",
        body: [
          {
            type: "TextBlock",
            text: "Approval Required",
            size: "medium",
            weight: "bolder",
            wrap: true
          },
          {
            type: "ColumnSet",
            columns: [
              {
                type: "Column",
                width: "auto",
                items: [
                  {
                    type: "Image",
                    url: "https://adaptivecards.io/content/cats/2.png",
                    size: "small",
                    style: "person"
                  }
                ]
              },
              {
                type: "Column",
                width: "stretch",
                items: [
                  { type: "TextBlock", text: "Sarah Chen", weight: "bolder", wrap: true },
                  { type: "TextBlock", text: "Submitted an expense report", spacing: "none", isSubtle: true, wrap: true, size: "small" }
                ]
              }
            ]
          },
          {
            type: "FactSet",
            facts: [
              { title: "Report", value: "Q1 Client Travel - Chicago" },
              { title: "Amount", value: "$2,340.00" },
              { title: "Submitted", value: "Feb 3, 2025" },
              { title: "Category", value: "Client Entertainment" }
            ]
          },
          {
            type: "Input.Text",
            id: "approvalComment",
            label: "Comment (optional)",
            placeholder: "Add a note...",
            isMultiline: true
          }
        ],
        actions: [
          { type: "Action.Submit", title: "Approve", style: "positive", data: { decision: "approve" } },
          { type: "Action.Submit", title: "Reject", style: "destructive", data: { decision: "reject" } },
          { type: "Action.Submit", title: "Request Info", data: { decision: "request_info" } }
        ]
      }
    },
    {
      name: "CSAT Survey",
      category: "Copilot Responses",
      card: {
        type: "AdaptiveCard",
        $schema: "http://adaptivecards.io/schemas/adaptive-card.json",
        version: "1.5",
        body: [
          {
            type: "TextBlock",
            text: "How did I do?",
            weight: "bolder",
            size: "medium",
            wrap: true
          },
          {
            type: "TextBlock",
            text: "Your feedback helps improve this assistant.",
            wrap: true,
            isSubtle: true,
            size: "small"
          },
          {
            type: "Input.ChoiceSet",
            id: "rating",
            label: "Rate your experience",
            style: "expanded",
            isRequired: true,
            choices: [
              { title: "Excellent - Fully resolved my issue", value: "5" },
              { title: "Good - Mostly helpful", value: "4" },
              { title: "Okay - Somewhat helpful", value: "3" },
              { title: "Poor - Not very helpful", value: "2" },
              { title: "Bad - Did not help at all", value: "1" }
            ]
          },
          {
            type: "Input.Text",
            id: "csatComment",
            label: "Any additional feedback?",
            placeholder: "Tell us more...",
            isMultiline: true
          }
        ],
        actions: [
          { type: "Action.Submit", title: "Submit Feedback", data: { action: "csat_submit" } },
          { type: "Action.Submit", title: "Skip", data: { action: "csat_skip" } }
        ]
      }
    },
    {
      name: "Error / Retry",
      category: "Copilot Responses",
      card: {
        type: "AdaptiveCard",
        $schema: "http://adaptivecards.io/schemas/adaptive-card.json",
        version: "1.5",
        body: [
          {
            type: "Container",
            style: "attention",
            items: [
              {
                type: "TextBlock",
                text: "Something went wrong",
                weight: "bolder",
                size: "medium",
                wrap: true
              },
              {
                type: "TextBlock",
                text: "I wasn't able to complete your request. This might be a temporary issue.",
                wrap: true,
                spacing: "small"
              }
            ]
          },
          {
            type: "FactSet",
            spacing: "small",
            facts: [
              { title: "Error", value: "Service temporarily unavailable" },
              { title: "Reference", value: "ERR-20250207-X4K" }
            ]
          },
          {
            type: "TextBlock",
            text: "You can try again, or I can connect you with a live agent if the problem persists.",
            wrap: true,
            size: "small",
            isSubtle: true,
            spacing: "small"
          }
        ],
        actions: [
          { type: "Action.Submit", title: "Try Again", data: { action: "retry" } },
          { type: "Action.Submit", title: "Talk to an Agent", data: { action: "escalate" } }
        ]
      }
    },

    // ── Copilot Studio: Ask with Adaptive Card ───────────────
    {
      name: "Ask - Contact Information",
      category: "Ask with Adaptive Card",
      card: {
        type: "AdaptiveCard",
        $schema: "http://adaptivecards.io/schemas/adaptive-card.json",
        version: "1.5",
        body: [
          {
            type: "TextBlock",
            text: "I'll need a few details to get started.",
            wrap: true,
            weight: "bolder"
          },
          {
            type: "Input.Text",
            id: "fullName",
            label: "Full Name",
            placeholder: "e.g. Jane Smith",
            isRequired: true,
            errorMessage: "Please enter your name"
          },
          {
            type: "Input.Text",
            id: "email",
            label: "Email Address",
            placeholder: "e.g. jane@contoso.com",
            style: "email",
            isRequired: true,
            errorMessage: "Please enter a valid email"
          },
          {
            type: "Input.Text",
            id: "phone",
            label: "Phone Number (optional)",
            placeholder: "e.g. (555) 123-4567",
            style: "tel"
          }
        ],
        actions: [
          { type: "Action.Submit", title: "Continue", data: { action: "collect_contact" } }
        ]
      }
    },
    {
      name: "Ask - IT Support Ticket",
      category: "Ask with Adaptive Card",
      card: {
        type: "AdaptiveCard",
        $schema: "http://adaptivecards.io/schemas/adaptive-card.json",
        version: "1.5",
        body: [
          {
            type: "TextBlock",
            text: "Submit a Support Request",
            weight: "bolder",
            size: "medium",
            wrap: true
          },
          {
            type: "TextBlock",
            text: "Please describe your issue and I'll create a ticket for you.",
            wrap: true,
            isSubtle: true,
            size: "small"
          },
          {
            type: "Input.ChoiceSet",
            id: "category",
            label: "Category",
            style: "compact",
            isRequired: true,
            errorMessage: "Please select a category",
            choices: [
              { title: "Hardware", value: "hardware" },
              { title: "Software / Applications", value: "software" },
              { title: "Network / VPN", value: "network" },
              { title: "Email / Calendar", value: "email" },
              { title: "Access / Permissions", value: "access" },
              { title: "Other", value: "other" }
            ]
          },
          {
            type: "Input.ChoiceSet",
            id: "priority",
            label: "Priority",
            style: "compact",
            value: "medium",
            choices: [
              { title: "Low - Minor inconvenience", value: "low" },
              { title: "Medium - Impacts my work", value: "medium" },
              { title: "High - Cannot work", value: "high" },
              { title: "Critical - Affects multiple people", value: "critical" }
            ]
          },
          {
            type: "Input.Text",
            id: "subject",
            label: "Subject",
            placeholder: "Brief summary of the issue",
            isRequired: true,
            errorMessage: "Please enter a subject"
          },
          {
            type: "Input.Text",
            id: "description",
            label: "Description",
            placeholder: "Describe the issue in detail. Include any error messages, steps to reproduce, and what you've already tried.",
            isMultiline: true,
            isRequired: true,
            errorMessage: "Please describe the issue"
          },
          {
            type: "Input.Toggle",
            id: "affectsOthers",
            title: "This issue also affects my colleagues",
            value: "false"
          }
        ],
        actions: [
          { type: "Action.Submit", title: "Submit Ticket", data: { action: "create_ticket" } }
        ]
      }
    },
    {
      name: "Ask - Appointment Booking",
      category: "Ask with Adaptive Card",
      card: {
        type: "AdaptiveCard",
        $schema: "http://adaptivecards.io/schemas/adaptive-card.json",
        version: "1.5",
        body: [
          {
            type: "TextBlock",
            text: "Book an Appointment",
            weight: "bolder",
            size: "medium",
            wrap: true
          },
          {
            type: "Input.ChoiceSet",
            id: "serviceType",
            label: "Service Type",
            style: "compact",
            isRequired: true,
            errorMessage: "Please select a service",
            choices: [
              { title: "General Consultation", value: "general" },
              { title: "Technical Review", value: "technical" },
              { title: "Strategy Session", value: "strategy" },
              { title: "Onboarding Call", value: "onboarding" }
            ]
          },
          {
            type: "Input.Date",
            id: "preferredDate",
            label: "Preferred Date",
            isRequired: true,
            errorMessage: "Please select a date"
          },
          {
            type: "Input.ChoiceSet",
            id: "preferredTime",
            label: "Preferred Time",
            style: "compact",
            isRequired: true,
            choices: [
              { title: "9:00 AM", value: "09:00" },
              { title: "10:00 AM", value: "10:00" },
              { title: "11:00 AM", value: "11:00" },
              { title: "1:00 PM", value: "13:00" },
              { title: "2:00 PM", value: "14:00" },
              { title: "3:00 PM", value: "15:00" },
              { title: "4:00 PM", value: "16:00" }
            ]
          },
          {
            type: "Input.Text",
            id: "bookingNotes",
            label: "Notes (optional)",
            placeholder: "Anything you'd like us to know beforehand...",
            isMultiline: true
          }
        ],
        actions: [
          { type: "Action.Submit", title: "Request Appointment", data: { action: "book_appointment" } }
        ]
      }
    },
    {
      name: "Ask - Expense Submission",
      category: "Ask with Adaptive Card",
      card: {
        type: "AdaptiveCard",
        $schema: "http://adaptivecards.io/schemas/adaptive-card.json",
        version: "1.5",
        body: [
          {
            type: "TextBlock",
            text: "Submit an Expense",
            weight: "bolder",
            size: "medium",
            wrap: true
          },
          {
            type: "Input.Text",
            id: "expenseTitle",
            label: "Expense Title",
            placeholder: "e.g. Client dinner - Acme Corp",
            isRequired: true,
            errorMessage: "Title is required"
          },
          {
            type: "Input.Number",
            id: "amount",
            label: "Amount ($)",
            placeholder: "0.00",
            min: 0,
            isRequired: true,
            errorMessage: "Please enter the amount"
          },
          {
            type: "Input.Date",
            id: "expenseDate",
            label: "Date of Expense",
            isRequired: true
          },
          {
            type: "Input.ChoiceSet",
            id: "expenseCategory",
            label: "Category",
            style: "compact",
            isRequired: true,
            choices: [
              { title: "Travel", value: "travel" },
              { title: "Meals / Entertainment", value: "meals" },
              { title: "Office Supplies", value: "supplies" },
              { title: "Software / Subscriptions", value: "software" },
              { title: "Training / Education", value: "training" },
              { title: "Other", value: "other" }
            ]
          },
          {
            type: "Input.Text",
            id: "expenseJustification",
            label: "Business Justification",
            placeholder: "Explain the business purpose...",
            isMultiline: true,
            isRequired: true,
            errorMessage: "Justification is required"
          },
          {
            type: "Input.Text",
            id: "costCenter",
            label: "Cost Center (optional)",
            placeholder: "e.g. CC-4500"
          }
        ],
        actions: [
          { type: "Action.Submit", title: "Submit Expense", data: { action: "submit_expense" } }
        ]
      }
    },
    {
      name: "Ask - Employee Onboarding",
      category: "Ask with Adaptive Card",
      card: {
        type: "AdaptiveCard",
        $schema: "http://adaptivecards.io/schemas/adaptive-card.json",
        version: "1.5",
        body: [
          {
            type: "TextBlock",
            text: "New Employee Setup",
            weight: "bolder",
            size: "medium",
            wrap: true
          },
          {
            type: "TextBlock",
            text: "Please provide the new hire details and I'll kick off the onboarding process.",
            wrap: true,
            isSubtle: true,
            size: "small"
          },
          {
            type: "Input.Text",
            id: "newHireName",
            label: "Employee Name",
            placeholder: "First and Last name",
            isRequired: true,
            errorMessage: "Name is required"
          },
          {
            type: "Input.Text",
            id: "newHireEmail",
            label: "Personal Email",
            placeholder: "For sending pre-start info",
            style: "email",
            isRequired: true
          },
          {
            type: "Input.Date",
            id: "startDate",
            label: "Start Date",
            isRequired: true
          },
          {
            type: "Input.ChoiceSet",
            id: "department",
            label: "Department",
            style: "compact",
            isRequired: true,
            choices: [
              { title: "Engineering", value: "engineering" },
              { title: "Sales", value: "sales" },
              { title: "Marketing", value: "marketing" },
              { title: "Finance", value: "finance" },
              { title: "HR", value: "hr" },
              { title: "Operations", value: "operations" }
            ]
          },
          {
            type: "Input.Text",
            id: "managerName",
            label: "Reporting Manager",
            placeholder: "Manager's name",
            isRequired: true
          },
          {
            type: "Input.ChoiceSet",
            id: "equipmentNeeded",
            label: "Equipment Required",
            isMultiSelect: true,
            style: "expanded",
            choices: [
              { title: "Laptop", value: "laptop" },
              { title: "Monitor", value: "monitor" },
              { title: "Keyboard & Mouse", value: "peripherals" },
              { title: "Headset", value: "headset" },
              { title: "Mobile Phone", value: "phone" }
            ]
          }
        ],
        actions: [
          { type: "Action.Submit", title: "Start Onboarding", data: { action: "start_onboarding" } }
        ]
      }
    },
    {
      name: "Ask - Address Collection",
      category: "Ask with Adaptive Card",
      card: {
        type: "AdaptiveCard",
        $schema: "http://adaptivecards.io/schemas/adaptive-card.json",
        version: "1.5",
        body: [
          {
            type: "TextBlock",
            text: "I'll need your shipping address.",
            wrap: true,
            weight: "bolder"
          },
          {
            type: "Input.Text",
            id: "street",
            label: "Street Address",
            placeholder: "123 Main St",
            isRequired: true,
            errorMessage: "Street address is required"
          },
          {
            type: "Input.Text",
            id: "street2",
            label: "Apt / Suite / Unit (optional)",
            placeholder: "Apt 4B"
          },
          {
            type: "ColumnSet",
            columns: [
              {
                type: "Column",
                width: "stretch",
                items: [
                  {
                    type: "Input.Text",
                    id: "city",
                    label: "City",
                    placeholder: "City",
                    isRequired: true
                  }
                ]
              },
              {
                type: "Column",
                width: "80px",
                items: [
                  {
                    type: "Input.Text",
                    id: "state",
                    label: "State",
                    placeholder: "ST",
                    isRequired: true
                  }
                ]
              },
              {
                type: "Column",
                width: "100px",
                items: [
                  {
                    type: "Input.Text",
                    id: "zip",
                    label: "ZIP",
                    placeholder: "00000",
                    isRequired: true
                  }
                ]
              }
            ]
          }
        ],
        actions: [
          { type: "Action.Submit", title: "Confirm Address", data: { action: "confirm_address" } }
        ]
      }
    },
    {
      name: "Ask - Quick Poll / Vote",
      category: "Ask with Adaptive Card",
      card: {
        type: "AdaptiveCard",
        $schema: "http://adaptivecards.io/schemas/adaptive-card.json",
        version: "1.5",
        body: [
          {
            type: "TextBlock",
            text: "Quick Poll",
            weight: "bolder",
            size: "medium",
            wrap: true
          },
          {
            type: "TextBlock",
            text: "When should we schedule the team offsite?",
            wrap: true
          },
          {
            type: "Input.ChoiceSet",
            id: "pollVote",
            label: "Pick your preferred option",
            style: "expanded",
            isRequired: true,
            errorMessage: "Please select an option",
            choices: [
              { title: "March 15 - Friday afternoon", value: "mar15" },
              { title: "March 22 - Full day Saturday", value: "mar22" },
              { title: "March 28 - Friday afternoon", value: "mar28" },
              { title: "No preference", value: "none" }
            ]
          },
          {
            type: "Input.Toggle",
            id: "canAttend",
            title: "I can definitely attend",
            value: "true"
          }
        ],
        actions: [
          { type: "Action.Submit", title: "Submit Vote", data: { action: "poll_vote" } }
        ]
      }
    },

    // ── Copilot Studio: Agent Workflows ──────────────────────
    {
      name: "Multi-Step Wizard (Step 1 of 3)",
      category: "Agent Workflows",
      card: {
        type: "AdaptiveCard",
        $schema: "http://adaptivecards.io/schemas/adaptive-card.json",
        version: "1.5",
        body: [
          {
            type: "ColumnSet",
            columns: [
              {
                type: "Column",
                width: "stretch",
                style: "accent",
                items: [
                  { type: "TextBlock", text: "Step 1", weight: "bolder", horizontalAlignment: "center", color: "accent", size: "small" },
                  { type: "TextBlock", text: "Details", horizontalAlignment: "center", size: "small", spacing: "none" }
                ]
              },
              {
                type: "Column",
                width: "stretch",
                items: [
                  { type: "TextBlock", text: "Step 2", horizontalAlignment: "center", isSubtle: true, size: "small" },
                  { type: "TextBlock", text: "Review", horizontalAlignment: "center", size: "small", spacing: "none", isSubtle: true }
                ]
              },
              {
                type: "Column",
                width: "stretch",
                items: [
                  { type: "TextBlock", text: "Step 3", horizontalAlignment: "center", isSubtle: true, size: "small" },
                  { type: "TextBlock", text: "Confirm", horizontalAlignment: "center", size: "small", spacing: "none", isSubtle: true }
                ]
              }
            ]
          },
          {
            type: "TextBlock",
            text: "Request Software Access",
            weight: "bolder",
            size: "medium",
            spacing: "medium",
            wrap: true
          },
          {
            type: "Input.ChoiceSet",
            id: "software",
            label: "Which application do you need access to?",
            style: "compact",
            isRequired: true,
            choices: [
              { title: "Microsoft Power BI", value: "powerbi" },
              { title: "Salesforce", value: "salesforce" },
              { title: "GitHub Enterprise", value: "github" },
              { title: "Adobe Creative Cloud", value: "adobe" },
              { title: "Jira / Confluence", value: "jira" }
            ]
          },
          {
            type: "Input.ChoiceSet",
            id: "accessLevel",
            label: "Access level needed",
            style: "compact",
            isRequired: true,
            choices: [
              { title: "Viewer / Read-only", value: "viewer" },
              { title: "Contributor / Editor", value: "editor" },
              { title: "Admin", value: "admin" }
            ]
          },
          {
            type: "Input.Text",
            id: "businessReason",
            label: "Business justification",
            placeholder: "Why do you need this access?",
            isMultiline: true,
            isRequired: true
          }
        ],
        actions: [
          { type: "Action.Submit", title: "Next: Review \u2192", data: { step: 1, action: "wizard_next" } }
        ]
      }
    },
    {
      name: "Authentication / Sign-In Prompt",
      category: "Agent Workflows",
      card: {
        type: "AdaptiveCard",
        $schema: "http://adaptivecards.io/schemas/adaptive-card.json",
        version: "1.5",
        body: [
          {
            type: "Container",
            style: "emphasis",
            items: [
              {
                type: "TextBlock",
                text: "Sign-in Required",
                weight: "bolder",
                size: "medium",
                horizontalAlignment: "center",
                wrap: true
              },
              {
                type: "TextBlock",
                text: "To access your account information, I need to verify your identity.",
                wrap: true,
                horizontalAlignment: "center",
                spacing: "small"
              }
            ]
          },
          {
            type: "TextBlock",
            text: "Click the button below to sign in securely with your organization account. Your credentials are never stored by this bot.",
            wrap: true,
            size: "small",
            isSubtle: true,
            spacing: "medium"
          }
        ],
        actions: [
          { type: "Action.OpenUrl", title: "Sign In with Microsoft", url: "https://login.microsoftonline.com" },
          { type: "Action.Submit", title: "Continue without signing in", data: { action: "skip_auth" } }
        ]
      }
    },
    {
      name: "Leave Request Workflow",
      category: "Agent Workflows",
      card: {
        type: "AdaptiveCard",
        $schema: "http://adaptivecards.io/schemas/adaptive-card.json",
        version: "1.5",
        body: [
          {
            type: "TextBlock",
            text: "Request Time Off",
            weight: "bolder",
            size: "medium",
            wrap: true
          },
          {
            type: "ColumnSet",
            columns: [
              {
                type: "Column",
                width: "stretch",
                items: [
                  {
                    type: "TextBlock",
                    text: "Available PTO",
                    size: "small",
                    isSubtle: true,
                    wrap: true
                  },
                  {
                    type: "TextBlock",
                    text: "12 days",
                    size: "large",
                    weight: "bolder",
                    color: "good",
                    spacing: "none"
                  }
                ]
              },
              {
                type: "Column",
                width: "stretch",
                items: [
                  {
                    type: "TextBlock",
                    text: "Used This Year",
                    size: "small",
                    isSubtle: true,
                    wrap: true
                  },
                  {
                    type: "TextBlock",
                    text: "8 days",
                    size: "large",
                    weight: "bolder",
                    spacing: "none"
                  }
                ]
              }
            ]
          },
          {
            type: "Input.ChoiceSet",
            id: "leaveType",
            label: "Leave Type",
            style: "compact",
            isRequired: true,
            choices: [
              { title: "Vacation / PTO", value: "pto" },
              { title: "Sick Leave", value: "sick" },
              { title: "Personal Day", value: "personal" },
              { title: "Bereavement", value: "bereavement" },
              { title: "Jury Duty", value: "jury" }
            ]
          },
          {
            type: "ColumnSet",
            columns: [
              {
                type: "Column",
                width: "stretch",
                items: [
                  {
                    type: "Input.Date",
                    id: "leaveStart",
                    label: "Start Date",
                    isRequired: true
                  }
                ]
              },
              {
                type: "Column",
                width: "stretch",
                items: [
                  {
                    type: "Input.Date",
                    id: "leaveEnd",
                    label: "End Date",
                    isRequired: true
                  }
                ]
              }
            ]
          },
          {
            type: "Input.Text",
            id: "leaveNotes",
            label: "Notes for your manager (optional)",
            placeholder: "Any context or coverage arrangements...",
            isMultiline: true
          }
        ],
        actions: [
          { type: "Action.Submit", title: "Submit Request", data: { action: "submit_leave" } }
        ]
      }
    },
    {
      name: "Room / Resource Booking",
      category: "Agent Workflows",
      card: {
        type: "AdaptiveCard",
        $schema: "http://adaptivecards.io/schemas/adaptive-card.json",
        version: "1.5",
        body: [
          {
            type: "TextBlock",
            text: "Book a Meeting Room",
            weight: "bolder",
            size: "medium",
            wrap: true
          },
          {
            type: "Input.Date",
            id: "bookingDate",
            label: "Date",
            isRequired: true
          },
          {
            type: "ColumnSet",
            columns: [
              {
                type: "Column",
                width: "stretch",
                items: [
                  {
                    type: "Input.Time",
                    id: "startTime",
                    label: "Start Time",
                    isRequired: true
                  }
                ]
              },
              {
                type: "Column",
                width: "stretch",
                items: [
                  {
                    type: "Input.Time",
                    id: "endTime",
                    label: "End Time",
                    isRequired: true
                  }
                ]
              }
            ]
          },
          {
            type: "Input.Number",
            id: "attendeeCount",
            label: "Number of Attendees",
            placeholder: "How many people?",
            min: 1,
            max: 50,
            isRequired: true
          },
          {
            type: "Input.ChoiceSet",
            id: "roomFeatures",
            label: "Room Requirements",
            isMultiSelect: true,
            style: "expanded",
            choices: [
              { title: "Video conferencing", value: "video" },
              { title: "Whiteboard", value: "whiteboard" },
              { title: "Phone line", value: "phone" },
              { title: "Catering available", value: "catering" }
            ]
          },
          {
            type: "Input.Text",
            id: "meetingTitle",
            label: "Meeting Title",
            placeholder: "e.g. Sprint Planning",
            isRequired: true
          }
        ],
        actions: [
          { type: "Action.Submit", title: "Find Available Rooms", data: { action: "find_rooms" } }
        ]
      }
    },
    {
      name: "Incident Report",
      category: "Agent Workflows",
      card: {
        type: "AdaptiveCard",
        $schema: "http://adaptivecards.io/schemas/adaptive-card.json",
        version: "1.5",
        body: [
          {
            type: "Container",
            style: "attention",
            items: [
              {
                type: "TextBlock",
                text: "Report an Incident",
                weight: "bolder",
                size: "medium",
                wrap: true
              }
            ]
          },
          {
            type: "Input.ChoiceSet",
            id: "incidentType",
            label: "Incident Type",
            style: "compact",
            isRequired: true,
            errorMessage: "Please select the incident type",
            choices: [
              { title: "Safety / Workplace", value: "safety" },
              { title: "Security Breach", value: "security" },
              { title: "System Outage", value: "outage" },
              { title: "Data / Privacy", value: "data" },
              { title: "Compliance Violation", value: "compliance" },
              { title: "Other", value: "other" }
            ]
          },
          {
            type: "Input.ChoiceSet",
            id: "severity",
            label: "Severity",
            style: "compact",
            isRequired: true,
            choices: [
              { title: "Critical - Immediate attention required", value: "critical" },
              { title: "High - Significant impact", value: "high" },
              { title: "Medium - Moderate impact", value: "medium" },
              { title: "Low - Minor issue", value: "low" }
            ]
          },
          {
            type: "Input.Text",
            id: "incidentLocation",
            label: "Location / System affected",
            placeholder: "e.g. Building 3, Floor 2 or Salesforce CRM",
            isRequired: true
          },
          {
            type: "Input.Text",
            id: "incidentDescription",
            label: "What happened?",
            placeholder: "Describe the incident, including time it occurred and anyone involved...",
            isMultiline: true,
            isRequired: true,
            errorMessage: "Description is required"
          },
          {
            type: "Input.Toggle",
            id: "anyoneInjured",
            title: "Someone was injured or at risk",
            value: "false"
          }
        ],
        actions: [
          { type: "Action.Submit", title: "Submit Incident Report", style: "destructive", data: { action: "report_incident" } }
        ]
      }
    },
    {
      name: "Order Lookup Result",
      category: "Agent Workflows",
      card: {
        type: "AdaptiveCard",
        $schema: "http://adaptivecards.io/schemas/adaptive-card.json",
        version: "1.5",
        body: [
          {
            type: "TextBlock",
            text: "Here are your recent orders:",
            weight: "bolder",
            wrap: true
          },
          {
            type: "Container",
            style: "emphasis",
            spacing: "small",
            items: [
              {
                type: "ColumnSet",
                columns: [
                  {
                    type: "Column",
                    width: "stretch",
                    items: [
                      { type: "TextBlock", text: "Order #ORD-8914", weight: "bolder", wrap: true },
                      { type: "TextBlock", text: "Surface Laptop 5", spacing: "none", size: "small", wrap: true }
                    ]
                  },
                  {
                    type: "Column",
                    width: "auto",
                    verticalContentAlignment: "center",
                    items: [
                      { type: "TextBlock", text: "Delivered", color: "good", weight: "bolder", size: "small" }
                    ]
                  }
                ]
              },
              {
                type: "FactSet",
                facts: [
                  { title: "Ordered", value: "Jan 28" },
                  { title: "Delivered", value: "Feb 2" },
                  { title: "Total", value: "$1,299.00" }
                ]
              }
            ]
          },
          {
            type: "Container",
            style: "emphasis",
            spacing: "small",
            items: [
              {
                type: "ColumnSet",
                columns: [
                  {
                    type: "Column",
                    width: "stretch",
                    items: [
                      { type: "TextBlock", text: "Order #ORD-9102", weight: "bolder", wrap: true },
                      { type: "TextBlock", text: "USB-C Hub + Wireless Mouse", spacing: "none", size: "small", wrap: true }
                    ]
                  },
                  {
                    type: "Column",
                    width: "auto",
                    verticalContentAlignment: "center",
                    items: [
                      { type: "TextBlock", text: "Shipped", color: "warning", weight: "bolder", size: "small" }
                    ]
                  }
                ]
              },
              {
                type: "FactSet",
                facts: [
                  { title: "Ordered", value: "Feb 5" },
                  { title: "Est. delivery", value: "Feb 10" },
                  { title: "Total", value: "$89.98" }
                ]
              }
            ]
          },
          {
            type: "TextBlock",
            text: "Select an order for more details or actions.",
            wrap: true,
            size: "small",
            isSubtle: true,
            spacing: "small"
          }
        ],
        actions: [
          { type: "Action.Submit", title: "Track #ORD-9102", data: { action: "track", orderId: "ORD-9102" } },
          { type: "Action.Submit", title: "Return / Exchange", data: { action: "return" } },
          { type: "Action.Submit", title: "Contact Support", data: { action: "support" } }
        ]
      }
    },

    // ── Copilot Studio: Data Collection (Ask) ────────────────
    {
      name: "Ask - Travel Request",
      category: "Ask with Adaptive Card",
      card: {
        type: "AdaptiveCard",
        $schema: "http://adaptivecards.io/schemas/adaptive-card.json",
        version: "1.5",
        body: [
          {
            type: "TextBlock",
            text: "Travel Request",
            weight: "bolder",
            size: "medium",
            wrap: true
          },
          {
            type: "TextBlock",
            text: "Tell me about your trip and I'll get you a quote.",
            wrap: true,
            isSubtle: true,
            size: "small"
          },
          {
            type: "Input.Text",
            id: "travelerName",
            label: "Traveler Name",
            placeholder: "Last, First",
            isRequired: true,
            errorMessage: "Please enter the traveler's name"
          },
          {
            type: "ColumnSet",
            columns: [
              {
                type: "Column",
                width: "stretch",
                items: [
                  {
                    type: "Input.Text",
                    id: "origin",
                    label: "From (City/Airport)",
                    placeholder: "e.g. SEA",
                    isRequired: true
                  }
                ]
              },
              {
                type: "Column",
                width: "stretch",
                items: [
                  {
                    type: "Input.Text",
                    id: "destination",
                    label: "To (City/Airport)",
                    placeholder: "e.g. ORD",
                    isRequired: true
                  }
                ]
              }
            ]
          },
          {
            type: "ColumnSet",
            columns: [
              {
                type: "Column",
                width: "stretch",
                items: [
                  {
                    type: "Input.Date",
                    id: "departDate",
                    label: "Depart",
                    isRequired: true
                  }
                ]
              },
              {
                type: "Column",
                width: "stretch",
                items: [
                  {
                    type: "Input.Date",
                    id: "returnDate",
                    label: "Return",
                    isRequired: true
                  }
                ]
              }
            ]
          },
          {
            type: "Input.ChoiceSet",
            id: "travelClass",
            label: "Class",
            style: "compact",
            value: "economy",
            choices: [
              { title: "Economy", value: "economy" },
              { title: "Premium Economy", value: "premium" },
              { title: "Business", value: "business" }
            ]
          },
          {
            type: "Input.Toggle",
            id: "needsHotel",
            title: "I also need a hotel",
            value: "true"
          },
          {
            type: "Input.Toggle",
            id: "needsRentalCar",
            title: "I need a rental car",
            value: "false"
          }
        ],
        actions: [
          { type: "Action.Submit", title: "Search Options", data: { action: "search_travel" } }
        ]
      }
    },
    {
      name: "Ask - Customer Identification",
      category: "Ask with Adaptive Card",
      card: {
        type: "AdaptiveCard",
        $schema: "http://adaptivecards.io/schemas/adaptive-card.json",
        version: "1.5",
        body: [
          {
            type: "TextBlock",
            text: "Let me look up your account",
            weight: "bolder",
            wrap: true
          },
          {
            type: "TextBlock",
            text: "Please provide one of the following so I can find your account:",
            wrap: true,
            size: "small",
            spacing: "small"
          },
          {
            type: "Input.ChoiceSet",
            id: "lookupMethod",
            label: "Look up by",
            style: "expanded",
            value: "email",
            choices: [
              { title: "Email address", value: "email" },
              { title: "Order number", value: "order" },
              { title: "Phone number", value: "phone" },
              { title: "Account ID", value: "account" }
            ]
          },
          {
            type: "Input.Text",
            id: "lookupValue",
            label: "Enter your details",
            placeholder: "Type here...",
            isRequired: true,
            errorMessage: "This field is required to look up your account"
          }
        ],
        actions: [
          { type: "Action.Submit", title: "Find My Account", data: { action: "lookup_customer" } }
        ]
      }
    },
    {
      name: "Ask - Product Return / Exchange",
      category: "Ask with Adaptive Card",
      card: {
        type: "AdaptiveCard",
        $schema: "http://adaptivecards.io/schemas/adaptive-card.json",
        version: "1.5",
        body: [
          {
            type: "TextBlock",
            text: "Return or Exchange Request",
            weight: "bolder",
            size: "medium",
            wrap: true
          },
          {
            type: "Input.Text",
            id: "orderNumber",
            label: "Order Number",
            placeholder: "e.g. ORD-12345",
            isRequired: true,
            errorMessage: "Please enter your order number"
          },
          {
            type: "Input.ChoiceSet",
            id: "returnType",
            label: "What would you like to do?",
            style: "expanded",
            isRequired: true,
            choices: [
              { title: "Return for refund", value: "refund" },
              { title: "Exchange for different item", value: "exchange" },
              { title: "Exchange for different size/color", value: "exchange_variant" }
            ]
          },
          {
            type: "Input.ChoiceSet",
            id: "returnReason",
            label: "Reason",
            style: "compact",
            isRequired: true,
            choices: [
              { title: "Defective / Damaged", value: "defective" },
              { title: "Wrong item received", value: "wrong_item" },
              { title: "Doesn't match description", value: "not_as_described" },
              { title: "Changed my mind", value: "changed_mind" },
              { title: "Arrived too late", value: "late" },
              { title: "Other", value: "other" }
            ]
          },
          {
            type: "Input.Text",
            id: "returnDetails",
            label: "Additional details",
            placeholder: "Describe the issue...",
            isMultiline: true
          }
        ],
        actions: [
          { type: "Action.Submit", title: "Submit Request", data: { action: "submit_return" } }
        ]
      }
    },

    // ── Copilot Studio: Specialized Agent Cards ──────────────
    {
      name: "FAQ Suggestion Chips",
      category: "Copilot Responses",
      card: {
        type: "AdaptiveCard",
        $schema: "http://adaptivecards.io/schemas/adaptive-card.json",
        version: "1.5",
        body: [
          {
            type: "TextBlock",
            text: "Here are some things I can help with:",
            wrap: true
          }
        ],
        actions: [
          { type: "Action.Submit", title: "What are your hours?", data: { intent: "store_hours" } },
          { type: "Action.Submit", title: "Track my order", data: { intent: "order_tracking" } },
          { type: "Action.Submit", title: "Return policy", data: { intent: "return_policy" } },
          { type: "Action.Submit", title: "Talk to a human", data: { intent: "escalate" } }
        ]
      }
    },
    {
      name: "Product Recommendation",
      category: "Copilot Responses",
      card: {
        type: "AdaptiveCard",
        $schema: "http://adaptivecards.io/schemas/adaptive-card.json",
        version: "1.5",
        body: [
          {
            type: "TextBlock",
            text: "Based on your preferences, I recommend:",
            wrap: true,
            isSubtle: true,
            size: "small"
          },
          {
            type: "Container",
            style: "emphasis",
            items: [
              {
                type: "ColumnSet",
                columns: [
                  {
                    type: "Column",
                    width: "auto",
                    items: [
                      {
                        type: "Image",
                        url: "https://adaptivecards.io/content/cats/2.png",
                        size: "medium",
                        altText: "Product image"
                      }
                    ]
                  },
                  {
                    type: "Column",
                    width: "stretch",
                    items: [
                      { type: "TextBlock", text: "Contoso Pro Headset X1", weight: "bolder", wrap: true },
                      { type: "TextBlock", text: "$149.99", color: "accent", weight: "bolder", spacing: "none" },
                      { type: "TextBlock", text: "Noise-cancelling, 40hr battery, Bluetooth 5.3. Perfect for hybrid work.", wrap: true, size: "small", spacing: "small" }
                    ]
                  }
                ]
              }
            ]
          },
          {
            type: "FactSet",
            facts: [
              { title: "Rating", value: "4.7 / 5 (2,341 reviews)" },
              { title: "Availability", value: "In stock" },
              { title: "Shipping", value: "Free 2-day delivery" }
            ]
          }
        ],
        actions: [
          { type: "Action.Submit", title: "Add to Cart", data: { action: "add_to_cart", sku: "PRO-X1" } },
          { type: "Action.Submit", title: "Show Similar", data: { action: "show_similar" } },
          { type: "Action.OpenUrl", title: "View Details", url: "https://contoso.com/products/pro-headset-x1" }
        ]
      }
    },
    {
      name: "Billing Summary",
      category: "Copilot Responses",
      card: {
        type: "AdaptiveCard",
        $schema: "http://adaptivecards.io/schemas/adaptive-card.json",
        version: "1.5",
        body: [
          {
            type: "TextBlock",
            text: "Your Account Summary",
            weight: "bolder",
            size: "medium",
            wrap: true
          },
          {
            type: "ColumnSet",
            columns: [
              {
                type: "Column",
                width: "stretch",
                items: [
                  { type: "TextBlock", text: "Current Balance", size: "small", isSubtle: true },
                  { type: "TextBlock", text: "$247.50", size: "extraLarge", weight: "bolder", color: "attention", spacing: "none" }
                ]
              },
              {
                type: "Column",
                width: "stretch",
                items: [
                  { type: "TextBlock", text: "Due Date", size: "small", isSubtle: true },
                  { type: "TextBlock", text: "Feb 28", size: "extraLarge", weight: "bolder", spacing: "none" }
                ]
              }
            ]
          },
          {
            type: "Container",
            style: "emphasis",
            spacing: "small",
            items: [
              {
                type: "FactSet",
                facts: [
                  { title: "Plan", value: "Business Premium" },
                  { title: "Billing Period", value: "Feb 1 - Feb 28, 2025" },
                  { title: "Last Payment", value: "$247.50 on Jan 28" },
                  { title: "Payment Method", value: "Visa ending 4242" },
                  { title: "Auto-Pay", value: "Enabled" }
                ]
              }
            ]
          }
        ],
        actions: [
          { type: "Action.Submit", title: "Make a Payment", data: { action: "make_payment" } },
          { type: "Action.Submit", title: "View Invoices", data: { action: "view_invoices" } },
          { type: "Action.Submit", title: "Update Payment Method", data: { action: "update_payment" } }
        ]
      }
    },
    {
      name: "Notification / Alert",
      category: "Copilot Responses",
      card: {
        type: "AdaptiveCard",
        $schema: "http://adaptivecards.io/schemas/adaptive-card.json",
        version: "1.5",
        body: [
          {
            type: "Container",
            style: "warning",
            items: [
              {
                type: "ColumnSet",
                columns: [
                  {
                    type: "Column",
                    width: "auto",
                    verticalContentAlignment: "center",
                    items: [
                      { type: "TextBlock", text: "\u26a0\ufe0f", size: "large" }
                    ]
                  },
                  {
                    type: "Column",
                    width: "stretch",
                    items: [
                      { type: "TextBlock", text: "Scheduled Maintenance", weight: "bolder", wrap: true },
                      { type: "TextBlock", text: "Saturday Feb 15, 2:00 AM - 6:00 AM EST", spacing: "none", size: "small", wrap: true }
                    ]
                  }
                ]
              }
            ]
          },
          {
            type: "TextBlock",
            text: "The following services will be temporarily unavailable during maintenance:",
            wrap: true,
            spacing: "small",
            size: "small"
          },
          {
            type: "TextBlock",
            text: "- Email (Exchange Online)\n- SharePoint & OneDrive\n- Teams (limited functionality)",
            wrap: true,
            size: "small"
          },
          {
            type: "TextBlock",
            text: "Please save your work before the maintenance window. All services are expected to resume by 6:00 AM EST.",
            wrap: true,
            size: "small",
            isSubtle: true,
            spacing: "small"
          }
        ],
        actions: [
          { type: "Action.Submit", title: "Remind me before it starts", data: { action: "set_reminder" } },
          { type: "Action.OpenUrl", title: "Service Status Page", url: "https://status.contoso.com" }
        ]
      }
    },

    // ── Copilot Studio: Agent Workflows (continued) ──────────
    {
      name: "Password Reset Self-Service",
      category: "Agent Workflows",
      card: {
        type: "AdaptiveCard",
        $schema: "http://adaptivecards.io/schemas/adaptive-card.json",
        version: "1.5",
        body: [
          {
            type: "TextBlock",
            text: "Password Reset",
            weight: "bolder",
            size: "medium",
            wrap: true
          },
          {
            type: "TextBlock",
            text: "Choose how you'd like to verify your identity and reset your password.",
            wrap: true,
            size: "small"
          },
          {
            type: "Input.Text",
            id: "username",
            label: "Username or email",
            placeholder: "e.g. jdoe@contoso.com",
            style: "email",
            isRequired: true,
            errorMessage: "Please enter your username or email"
          },
          {
            type: "Input.ChoiceSet",
            id: "verifyMethod",
            label: "Verification method",
            style: "expanded",
            isRequired: true,
            choices: [
              { title: "Send code to recovery email", value: "email" },
              { title: "Send SMS to phone on file", value: "sms" },
              { title: "Answer security questions", value: "questions" }
            ]
          }
        ],
        actions: [
          { type: "Action.Submit", title: "Send Verification", data: { action: "verify_identity" } },
          { type: "Action.Submit", title: "I need help from IT", data: { action: "escalate_it" } }
        ]
      }
    },
    {
      name: "FAQ / Policy Lookup Response",
      category: "Copilot Responses",
      card: {
        type: "AdaptiveCard",
        $schema: "http://adaptivecards.io/schemas/adaptive-card.json",
        version: "1.5",
        body: [
          {
            type: "TextBlock",
            text: "Return & Refund Policy",
            weight: "bolder",
            size: "medium",
            color: "accent",
            wrap: true
          },
          {
            type: "TextBlock",
            text: "Here's a summary of our return policy:",
            wrap: true,
            spacing: "small",
            isSubtle: true,
            size: "small"
          },
          {
            type: "FactSet",
            facts: [
              { title: "Return Window", value: "30 days from delivery" },
              { title: "Condition", value: "Unused, original packaging" },
              { title: "Refund Method", value: "Original payment method" },
              { title: "Processing Time", value: "5-7 business days" },
              { title: "Exceptions", value: "Final sale items, gift cards" }
            ]
          },
          {
            type: "Container",
            style: "emphasis",
            spacing: "small",
            items: [
              {
                type: "TextBlock",
                text: "**Free returns** on all orders over $50. A prepaid shipping label will be provided.",
                wrap: true,
                size: "small"
              }
            ]
          }
        ],
        actions: [
          { type: "Action.Submit", title: "Start a Return", data: { action: "start_return" } },
          { type: "Action.OpenUrl", title: "Full Policy Details", url: "https://contoso.com/returns" },
          { type: "Action.Submit", title: "I have more questions", data: { action: "more_questions" } }
        ]
      }
    },
    {
      name: "Action Completed / Success",
      category: "Copilot Responses",
      card: {
        type: "AdaptiveCard",
        $schema: "http://adaptivecards.io/schemas/adaptive-card.json",
        version: "1.5",
        body: [
          {
            type: "Container",
            style: "good",
            items: [
              {
                type: "TextBlock",
                text: "Your request has been completed",
                weight: "bolder",
                size: "medium",
                wrap: true
              }
            ]
          },
          {
            type: "FactSet",
            spacing: "small",
            facts: [
              { title: "Request", value: "Password reset" },
              { title: "Account", value: "john.doe@contoso.com" },
              { title: "Completed at", value: "Feb 8, 2025 at 10:42 AM" },
              { title: "Ticket #", value: "REQ-28471" }
            ]
          },
          {
            type: "TextBlock",
            text: "A confirmation has been sent to your recovery email. Your temporary password will expire in 24 hours.",
            wrap: true,
            size: "small",
            isSubtle: true,
            spacing: "small"
          }
        ],
        actions: [
          { type: "Action.Submit", title: "I need something else", data: { action: "new_request" } },
          { type: "Action.Submit", title: "That's all, thanks!", data: { action: "end_conversation" } }
        ]
      }
    }
  ]
};
