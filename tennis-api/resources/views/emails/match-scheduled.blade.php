<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
</head>
<body style="margin:0; padding:0; background-color:#FAFAF8; font-family: -apple-system, 'Segoe UI', Roboto, sans-serif; color:#2A2A2A;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#FAFAF8; padding:24px 0;">
    <tr>
      <td align="center">
        <table role="presentation" width="480" cellpadding="0" cellspacing="0" style="background-color:#FFFFFF; border-radius:16px; overflow:hidden; box-shadow:0 1px 3px rgba(0,0,0,0.08);">
          <tr>
            <td style="background-color:#2E7D4F; padding:20px 24px;">
              <span style="font-size:20px; font-weight:700; color:#FFFFFF;">🎾 Tennis Tracker</span>
            </td>
          </tr>
          <tr>
            <td style="padding:28px 24px;">
              <h1 style="font-size:18px; font-weight:700; margin:0 0 16px 0; color:#235F3D;">
                Partita programmata
              </h1>

              <p style="font-size:16px; margin:0 0 20px 0;">
                <strong>{{ $match->playerOne->name }}</strong> vs <strong>{{ $match->playerTwo->name }}</strong>
              </p>

              <table role="presentation" cellpadding="0" cellspacing="0" style="width:100%; margin-bottom:24px;">
                <tr>
                  <td style="padding:6px 0; font-size:14px; color:#666;">Data</td>
                  <td style="padding:6px 0; font-size:14px; text-align:right; font-weight:600;">{{  $formattedDate  }}</td>
                </tr>
                @if($match->match_time)
                <tr>
                  <td style="padding:6px 0; font-size:14px; color:#666;">Orario</td>
                  <td style="padding:6px 0; font-size:14px; text-align:right; font-weight:600;">{{ $match->match_time }}</td>
                </tr>
                @endif
                @if($match->court)
                <tr>
                  <td style="padding:6px 0; font-size:14px; color:#666;">Campo</td>
                  <td style="padding:6px 0; font-size:14px; text-align:right; font-weight:600;">{{ $match->court->name }}</td>
                </tr>
                @endif
              </table>

              <p style="font-size:13px; color:#888; margin:0 0 20px 0;">
                In allegato trovi un file per aggiungere l'evento al calendario del telefono (iPhone e Android).
              </p>

              <div style="text-align:center;">
                <span style="display:inline-block; background-color:#F4A300; color:#FFFFFF; font-weight:600; font-size:14px; padding:12px 24px; border-radius:12px;">
                  📅 Vedi allegato calendario
                </span>
              </div>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>