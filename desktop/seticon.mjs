import * as ResEdit from 'resedit'; import * as PE from 'pe-library'; import fs from 'fs';
const [exe,ico]=process.argv.slice(2);
const e=PE.NtExecutable.from(fs.readFileSync(exe),{ignoreCert:true}); const res=PE.NtExecutableResource.from(e);
const icon=ResEdit.Data.IconFile.from(fs.readFileSync(ico));
ResEdit.Resource.IconGroupEntry.replaceIconsForResource(res.entries,1,1033,icon.icons.map(i=>i.data));
const vi=ResEdit.Resource.VersionInfo.fromEntries(res.entries)[0];
vi.setStringValues({lang:1033,codepage:1200},{ProductName:'MécaVision',FileDescription:'MécaVision – diagnostic auto',CompanyName:'MécaVision',LegalCopyright:'N’goran Landry'});
vi.setFileVersion(2,0,0,0,1033);vi.setProductVersion(2,0,0,0,1033);vi.outputToResourceEntries(res.entries);
res.outputResource(e);fs.writeFileSync(exe,Buffer.from(e.generate()));console.log('icon set');
