# Contract: Forms

Interfaces the site exposes to visitors and to an optional third-party form service. Entities and states:
[data-model.md](../data-model.md).

## Shared validation behaviour

- The HTML carries native constraints (`required`, `type="email"`, `minlength`, `maxlength`). When JavaScript
  runs, the form gets `noValidate = true` and the custom validator takes over.
- Every validated control (or group `fieldset`) carries `data-field`. Its error element is
  `<p class="field__error" id="{id}-error" hidden>` with an icon and a `<span>` for the message, referenced by
  the control's `aria-describedby`.
- A field is validated when it loses focus (if it has a value or the form was already submitted), on
  `change` for groups, and on every `input` while it is showing an error. Errors clear as soon as the value
  becomes valid.
- Invalid controls get `aria-invalid="true"`; invalid groups get the class `is-invalid`.
- On submit with errors, the contact form fills `[data-error-summary]` (a `role="alert"` box with links to
  each problem field), un-hides it and focuses it. Activating a link focuses the field (or the first input of
  a group) and scrolls it into view.
- Emails must match `^[^\s@]+@[^\s@]+\.[^\s@]{2,}$` after trimming.

## Enquiry form (`contact.html`)

```html
<form class="form" id="contact-form" data-validate data-endpoint="" data-success="contact-success"
      action="mailto:hello@craftline.example" method="post" enctype="text/plain">
```

`data-success` names the id of the success view, which sits next to the form (outside it) so it stays
visible when the form is hidden.

| Control | `name` | Required | Message when invalid |
|---------|--------|----------|----------------------|
| Name | `name` | yes | "Enter your name." / "Name must be at least 2 characters." |
| Email | `email` | yes | "Enter your email address." / "Enter a valid email address, like name@company.com." |
| Company | `company` | no | none |
| Services (checkboxes) | `services` | ≥ 1 | "Choose at least one service." |
| Budget (radios) | `budget` | yes | "Choose a budget range." |
| Timeline (select) | `timeline` | no | none |
| Project details | `details` | yes, 20–1,000 | "Tell us a little about your project." / "Add a few more details (at least 20 characters)." |
| Privacy consent | `consent` | yes | "Please agree to the privacy notice so we can reply." |

The project details field shows a live counter `n / 1000` (`[data-char-count="details"]`, `aria-hidden`)
that turns to the danger colour above 90%. The limit itself is stated in the field hint for screen readers.

### Submission

| Mode | Trigger | Request | Outcome |
|------|---------|---------|---------|
| Demo | `data-endpoint` empty | none (≈700 ms simulated) | Success view with the demo note visible |
| Connected | `data-endpoint` set to an HTTPS URL | `POST {endpoint}`, body `FormData`, header `Accept: application/json` | 2xx → success view; anything else or a network error → failure alert |
| No JavaScript | browser submit | native validation, then the `mailto:` action opens the visitor's email app | handled by the email app |

- While submitting, the submit button gets `aria-busy="true"` (spinner shown) and is disabled.
- **Success view** (`[data-form-success]`, `tabindex="-1"`): the form is hidden and the view receives focus.
  Heading "Thanks, {first name}! Your message is in." (the `[data-success-name]` slot receives ", {first name}"
  or stays empty). Body: "We'll review your project and reply within one business day with next steps." Demo
  note (`[data-demo-note]`, shown only in demo mode): "Demo mode: this site isn't connected to a form service
  yet, so your message wasn't sent anywhere."
- **Failure alert** (`[data-form-alert]`, `role="alert"`): "Sorry, your message couldn't be sent. Please try
  again, or email us at hello@craftline.example." The form keeps every value.

To connect a real service, set `data-endpoint` (and `action`, for the no-JavaScript path) to the service's
form URL. No other change is needed.

## Newsletter form (footer, every page)

```html
<form class="newsletter" data-validate data-endpoint="" action="mailto:hello@craftline.example?subject=Newsletter"
      method="post" enctype="text/plain">
```

| Control | `name` | Required | Message when invalid |
|---------|--------|----------|----------------------|
| Email | `email` | yes | "Enter your email address." / "Enter a valid email address, like name@company.com." |

- Errors show inline only (no summary). On success the field is cleared and `[data-form-status]`
  (`role="status"`) reads "Thanks! You're on the list.", with " (Demo mode: nothing was sent.)" appended in demo mode.
- Each page uses unique ids for the newsletter input (`nl-email`) and its error (`nl-email-error`).
