const base='https://rushikeshkatari.github.io/gitbeam/'
const github='https://github.com/RushikeshKatari/'
const recover=manifest=>base+'decoder/#url='+encodeURIComponent(manifest+'/transfer.json')
const desktop=recover(github+'FileManager/blob/local-edition/gitbeam/desktop-v1')
export const links={
  site:base,
  quick:recover(base+'sample'),
  protected:recover(base+'demo/locked'),
  snake:'https://rushikeshkatari.github.io/snakegame/',
  screen:github+'snakegame#offline-transfer',
  video:recover(github+'test/blob/main/gitbeam/v1.0.0'),
  android:recover(github+'FileManager/blob/local-edition/gitbeam/local-v1'),
  guide:github+'gitbeam#interview-demo',
  source:github+'gitbeam',
  windows:desktop,
  mac:desktop,
  iphone:base+'filemanager/',
  docs:github+'FileManager/tree/local-edition#interview-walkthrough',
  code:github+'FileManager/tree/local-edition'
}
