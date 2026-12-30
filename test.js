const h=require('fs').readFileSync(__dirname+'/index.html','utf8');eval(h.split('<script id="core">')[1].split('</script>')[0]+`
const A=require('assert'),s={near:.2,tol:1e-6,mode:'both',sc:1,sf:-1,cn:2,cf:5},L=[0,10].flatMap(x=>[{x,y:-10,z:9.8},{x,y:0,z:10},{x,y:10,z:9.8}]),Z=raster(L,[0,3,4,0,4,1,1,4,5,1,5,2],0,0,-10,3,5,5).Z;
A.equal(adjust(11,10,.2,s).z,11.02);A.equal(adjust(11,10,.2001,s).z,11.05);A.equal(adjust(9,10,.1,s).z,8.98);A.equal(adjust(9,10,1,s).z,8.95);
A.equal(adjust(10,10,1,s).corr,0);A.equal(adjust(10,null,1,s).corr,0);A(Math.abs(Z[3*3+1]-9.9)<1e-9);A(Math.abs(Z[2*3+1]-10)<1e-9);A.equal(num('۱۲٫۵'),12.5);
console.log('OK')`);
for(const m of h.matchAll(/<script(?: id="core")?>([\s\S]*?)<\/script>/g))new Function(m[1]);console.log('syntax OK')
