import os
from email.mime.image import MIMEImage

LOGO_PATH = os.path.join(os.path.dirname(__file__), 'assets', 'logo.png')


def attach_logo(email_message):
    """Embeds the logo as an inline (Content-ID) attachment instead of a
    remote-hosted <img src>, so it shows up without depending on the live
    site responding fast enough — or on the mail client fetching external
    images at all. Call this after attach_alternative(html, 'text/html')."""
    email_message.mixed_subtype = 'related'
    with open(LOGO_PATH, 'rb') as f:
        logo = MIMEImage(f.read())
    logo.add_header('Content-ID', '<logo>')
    # Deliberately no Content-Disposition header: adding one (even
    # "inline") makes Gmail show the image as a separate attachment chip
    # in addition to rendering it inline via the cid: reference.
    email_message.attach(logo)


def render_account_email_html(display_name, intro, rows, cta_label, cta_url, footer_note=None, logo_src='https://dunamisfa.org/logo1r.png'):
    """A small branded HTML card matching the dashboard's own colors
    (#f18228 orange, #0f172a navy) and logo, for account/credential emails.
    `rows` is a list of (label, value) pairs shown as a details block.
    `logo_src` defaults to the remote hosted URL to avoid showing up as a
    separate attachment chip in the email client."""

    rows_html = ''.join(
        f'''<tr>
              <td style="padding:6px 0;color:#64748b;font-size:13px;width:170px;vertical-align:top;">{label}</td>
              <td style="padding:6px 0;color:#0f172a;font-size:14px;font-weight:600;font-family:'Courier New',monospace;">{value}</td>
            </tr>'''
        for label, value in rows
    )

    footer_note_html = (
        f'<p style="margin:20px 0 0;font-size:12px;color:#94a3b8;line-height:1.5;">{footer_note}</p>'
        if footer_note else ''
    )

    return f'''<!DOCTYPE html>
<html>
  <body style="margin:0;padding:24px;background:#f1f5f9;font-family:'Segoe UI',Arial,sans-serif;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
      <tr>
        <td align="center">
          <table role="presentation" width="480" cellpadding="0" cellspacing="0"
                 style="background:#ffffff;border-radius:12px;overflow:hidden;border:1px solid #e5e7eb;max-width:480px;">
            <tr><td style="height:6px;background:#f18228;line-height:0;font-size:0;">&nbsp;</td></tr>
            <tr>
              <td style="padding:32px 32px 8px 32px;text-align:center;">
                <img src="{logo_src}" alt="Logo" width="120" style="display:block;margin:0 auto 12px auto;" />
                <div style="font-size:17px;font-weight:700;color:#0f172a;">Dunamis Fellowship Arua Uganda</div>
              </td>
            </tr>
            <tr>
              <td style="padding:16px 32px 0 32px;">
                <p style="margin:0 0 4px 0;font-size:16px;font-weight:600;color:#0f172a;">Hi {display_name},</p>
                <p style="margin:0 0 4px 0;font-size:14px;color:#334155;line-height:1.5;">{intro}</p>
              </td>
            </tr>
            <tr>
              <td style="padding:16px 32px 4px 32px;">
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f8fafc;border-radius:8px;">
                  <tr>
                    <td style="padding:16px;">
                      <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                        {rows_html}
                      </table>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>
            <tr>
              <td style="padding:12px 32px 28px 32px;text-align:center;">
                <a href="{cta_url}" style="display:inline-block;background:#f18228;color:#ffffff;text-decoration:none;
                          font-weight:600;font-size:14px;padding:12px 32px;border-radius:8px;">{cta_label}</a>
                {footer_note_html}
              </td>
            </tr>
            <tr>
              <td style="padding:16px 32px;background:#f8fafc;text-align:center;border-top:1px solid #e5e7eb;">
                <p style="margin:0;font-size:12px;color:#94a3b8;">God bless you! &mdash; Dunamis Fellowship Arua Uganda</p>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>'''
