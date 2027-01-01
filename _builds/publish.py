"""Assemble an immutable, allowlisted static playtest site. No game code is executed."""
import hashlib,json,shutil,stat,zipfile
from pathlib import Path,PurePosixPath
# Run from checkout root. All artifacts, including existing routes, must match the committed manifest.
root=Path.cwd(); builds=root/'_builds'; site=root/'_site'; data=json.loads((builds/'site-manifest.json').read_text());expected=data['files'];archives=data['archives'];H=lambda b:hashlib.sha256(b).hexdigest()
allowed_suffix={'.html','.js','.css','.png','.jpg','.jpeg','.webp','.mp3','.wav','.txt'}; direct={'travel','travel-r2','home'}; staged={}
def safe(n):
 p=PurePosixPath(n);assert not p.is_absolute() and '..' not in p.parts and '\\' not in n and not any(x.startswith('.') for x in p.parts),n
 assert p.suffix.lower() in allowed_suffix,n
 return p
for name,sha in archives.items():
 path=builds/name;assert path.name==name and path.suffix=='.zip' and H(path.read_bytes())==sha,name
 with zipfile.ZipFile(path) as z:
  assert len(z.infolist())<=200 and sum(i.file_size for i in z.infolist())<=50*1024*1024 and z.testzip() is None,name
  for i in z.infolist():
   n=i.filename;p=safe(n);assert not i.is_dir() and not stat.S_ISLNK(i.external_attr>>16) and p.parts[0] not in direct and n not in staged and n in expected,n
   b=z.read(i);assert H(b)==expected[n],n;staged[n]=b
for n in expected:
 if n in staged:continue
 p=PurePosixPath(n)
 if n=='hall/index.html':source=builds/'hall.html'
 elif n in ('index.html','robots.txt','.nojekyll'):source=root/n
 else:assert safe(n).parts[0] in direct,n;source=root/n
 assert source.is_file() and not source.is_symlink() and H(source.read_bytes())==expected[n],n;staged[n]=source.read_bytes()
assert set(staged)==set(expected)
assert not site.exists(),site
for n,b in staged.items():
 dest=site/n;dest.parent.mkdir(parents=True,exist_ok=True);dest.write_bytes(b)
print(f'Verified {len(staged)} static paths and {len(archives)} archives. Old routes byte-identical. No source or QA files copied.')
