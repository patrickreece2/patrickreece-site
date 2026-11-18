import type { APIContext } from '@cloudflare/workers-types';

export async function onRequestGet(context: APIContext): Promise<Response> {
  const updated = new Date().toISOString().split('T')[0];
  const studies = [
    { id: 'platform', title: 'An inherited analytics platform, taken to production' },
    { id: 'numbers', title: 'Making a green status mean the numbers are right' },
    { id: 'alerting', title: 'Alerting and access, managed as code' },
    { id: 'native', title: 'One native SDK core, five platforms, one engineer' },
    { id: 'webview', title: 'Running a buyer\'s tracking scripts inside someone else\'s game' },
    { id: 'viewability', title: 'Measuring whether a player can see an ad' },
    { id: 'textures', title: 'Loading ad textures without a frame hitch' },
    { id: 'unityv3', title: 'Moving a shipped Unity plugin onto a shared native core' },
    { id: 'smoke', title: 'Nightly tests across more Unity setups than one night can run' },
    { id: 'agents', title: 'Seven agents, one engineer accountable' },
  ];
  const pick = studies[Math.floor(Math.random() * studies.length)];
  const html = `
<section id="live-strip">
  <p class="strip-meta">Site last updated ${updated}</p>
  <p class="strip-highlight">On the site: <a href="#${pick.id}">${pick.title}</a></p>
</section>
`.trim();
  return new Response(html, {
    headers: { 'Content-Type': 'text/html; charset=utf-8' },
  });
}
