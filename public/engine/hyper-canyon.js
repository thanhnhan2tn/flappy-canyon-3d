(async function bootHyperCanyonEngine() {
  const setStatus = (msg, pct) => {
    const lt = document.getElementById('lt');
    if (lt) lt.textContent = msg;
    const bar = document.querySelector('#bar i');
    if (bar && pct != null) bar.style.width = pct + '%';
  };
  try {
    setStatus('Loading asset manifest...', 5);
    const res = await fetch('./assets/extracted/manifest.json');
    if (!res.ok) throw new Error('manifest HTTP ' + res.status);
    const manifest = await res.json();
    setStatus('Loading ' + manifest.buffers.length + ' 3D buffers...', 8);
    const bins = {};
    await Promise.all(manifest.buffers.map(async (fname) => {
      const r = await fetch('./assets/extracted/buffers/' + fname);
      if (!r.ok) throw new Error(fname + ' HTTP ' + r.status);
      const ab = await r.arrayBuffer();
      const bytes = new Uint8Array(ab);
      let binStr = '';
      const chunk = 0x8000;
      for (let i = 0; i < bytes.length; i += chunk) {
        binStr += String.fromCharCode.apply(null, bytes.subarray(i, i + chunk));
      }
      bins[fname] = btoa(binStr);
    }));
    window.__GAME_BINS = bins;
    setStatus('Initializing WebGL2 engine...', 12);
  } catch (err) {
    setStatus('Failed to load extracted assets: ' + err.message, 4);
    console.error(err);
    return;
  }
requestAnimationFrame(()=>setTimeout(()=>{try{(()=>{var OI=Object.defineProperty;var LI=(w,A)=>{for(var B in A)OI(w,B,{get:A[B],enumerable:!0})};var S={};LI(S,{ACESFilmicToneMapping:()=>hn,AddEquation:()=>dQ,AddOperation:()=>on,AdditiveAnimationBlendMode:()=>Ro,AdditiveBlending:()=>Io,AgXToneMapping:()=>rn,AlphaFormat:()=>Uo,AlwaysCompare:()=>dn,AlwaysDepth:()=>Fe,AlwaysStencilFunc:()=>et,AmbientLight:()=>ge,AnimationAction:()=>Ie,AnimationClip:()=>sw,AnimationLoader:()=>jt,AnimationMixer:()=>Ot,AnimationObjectGroup:()=>St,AnimationUtils:()=>lt,ArcCurve:()=>UE,ArrayCamera:()=>ne,ArrowHelper:()=>to,AttachedBindMode:()=>Et,Audio:()=>ce,AudioAnalyser:()=>Nt,AudioContext:()=>ig,AudioListener:()=>Yt,AudioLoader:()=>pt,AxesHelper:()=>oo,BackSide:()=>tP,BasicDepthPacking:()=>Tn,BasicShadowMap:()=>k8,BatchedMesh:()=>IE,Bone:()=>JD,BooleanKeyframeTrack:()=>hQ,Box2:()=>qt,Box3:()=>WB,Box3Helper:()=>eo,BoxGeometry:()=>Dw,BoxHelper:()=>Eo,BufferAttribute:()=>hB,BufferGeometry:()=>QB,BufferGeometryLoader:()=>se,ByteType:()=>ao,Cache:()=>QQ,Camera:()=>Ow,CameraHelper:()=>go,CanvasTexture:()=>Tt,CapsuleGeometry:()=>aE,CatmullRomCurve3:()=>lE,CineonToneMapping:()=>cn,CircleGeometry:()=>fE,ClampToEdgeWrapping:()=>IP,Clock:()=>ie,Color:()=>YA,ColorKeyframeTrack:()=>og,ColorManagement:()=>oB,CompressedArrayTexture:()=>ft,CompressedCubeTexture:()=>Ht,CompressedTexture:()=>Ww,CompressedTextureLoader:()=>Rt,ConeGeometry:()=>_D,ConstantAlphaFactor:()=>en,ConstantColorFactor:()=>gn,Controls:()=>no,CubeCamera:()=>gE,CubeReflectionMapping:()=>MQ,CubeRefractionMapping:()=>NQ,CubeTexture:()=>gw,CubeTextureLoader:()=>ut,CubeUVReflectionMapping:()=>Vw,CubicBezierCurve:()=>$D,CubicBezierCurve3:()=>jE,CubicInterpolant:()=>_E,CullFaceBack:()=>co,CullFaceFront:()=>ms,CullFaceFrontBack:()=>z8,CullFaceNone:()=>Ws,Curve:()=>UP,CurvePath:()=>uE,CustomBlending:()=>Ks,CustomToneMapping:()=>In,CylinderGeometry:()=>qD,Cylindrical:()=>Vt,Data3DTexture:()=>Nw,DataArrayTexture:()=>Gw,DataTexture:()=>kP,DataTextureLoader:()=>xt,DataUtils:()=>ot,DecrementStencilOp:()=>K8,DecrementWrapStencilOp:()=>X8,DefaultLoadingManager:()=>Ln,DepthFormat:()=>pw,DepthStencilFormat:()=>AD,DepthTexture:()=>VD,DetachedBindMode:()=>Mn,DirectionalLight:()=>De,DirectionalLightHelper:()=>Do,DiscreteInterpolant:()=>$E,DodecahedronGeometry:()=>HE,DoubleSide:()=>YP,DstAlphaFactor:()=>Bn,DstColorFactor:()=>Qn,DynamicCopyUsage:()=>Cc,DynamicDrawUsage:()=>Qc,DynamicReadUsage:()=>gc,EdgesGeometry:()=>TE,EllipseCurve:()=>mw,EqualCompare:()=>un,EqualDepth:()=>ae,EqualStencilFunc:()=>_8,EquirectangularReflectionMapping:()=>hg,EquirectangularRefractionMapping:()=>Ig,Euler:()=>TP,EventDispatcher:()=>dP,ExternalTexture:()=>ZD,ExtrudeGeometry:()=>dE,FileLoader:()=>KP,Float16BufferAttribute:()=>It,Float32BufferAttribute:()=>yA,FloatType:()=>rP,Fog:()=>CE,FogExp2:()=>eE,FramebufferTexture:()=>at,FrontSide:()=>cQ,Frustum:()=>YQ,FrustumArray:()=>hE,GLBufferAttribute:()=>bt,GLSL1:()=>oc,GLSL3:()=>xo,GreaterCompare:()=>xn,GreaterDepth:()=>He,GreaterEqualCompare:()=>kn,GreaterEqualDepth:()=>fe,GreaterEqualStencilFunc:()=>Pc,GreaterStencilFunc:()=>Ac,GridHelper:()=>Qo,Group:()=>zQ,HalfFloatType:()=>_w,HemisphereLight:()=>Be,HemisphereLightHelper:()=>Po,IcosahedronGeometry:()=>pE,ImageBitmapLoader:()=>dt,ImageLoader:()=>nw,ImageUtils:()=>DE,IncrementStencilOp:()=>b8,IncrementWrapStencilOp:()=>J8,InstancedBufferAttribute:()=>vQ,InstancedBufferGeometry:()=>oe,InstancedInterleavedBuffer:()=>mt,InstancedMesh:()=>cE,Int16BufferAttribute:()=>ct,Int32BufferAttribute:()=>ht,Int8BufferAttribute:()=>st,IntType:()=>le,InterleavedBuffer:()=>yw,InterleavedBufferAttribute:()=>Ew,Interpolant:()=>ew,InterpolateDiscrete:()=>GD,InterpolateLinear:()=>wE,InterpolateSmooth:()=>_g,InterpolationSamplingMode:()=>ic,InterpolationSamplingType:()=>nc,InvertStencilOp:()=>V8,KeepStencilOp:()=>_Q,KeyframeTrack:()=>FP,LOD:()=>sE,LatheGeometry:()=>vE,Layers:()=>Sw,LessCompare:()=>Rn,LessDepth:()=>Me,LessEqualCompare:()=>uo,LessEqualDepth:()=>Pw,LessEqualStencilFunc:()=>$8,LessStencilFunc:()=>q8,Light:()=>gQ,LightProbe:()=>Ce,Line:()=>DQ,Line3:()=>_t,LineBasicMaterial:()=>AP,LineCurve:()=>Ag,LineCurve3:()=>RE,LineDashedMaterial:()=>qE,LineLoop:()=>rE,LineSegments:()=>vP,LinearFilter:()=>OB,LinearInterpolant:()=>tg,LinearMipMapLinearFilter:()=>Y8,LinearMipMapNearestFilter:()=>v8,LinearMipmapLinearFilter:()=>GP,LinearMipmapNearestFilter:()=>rg,LinearSRGBColorSpace:()=>ww,LinearToneMapping:()=>sn,LinearTransfer:()=>SD,Loader:()=>QP,LoaderUtils:()=>ng,LoadingManager:()=>sg,LoopOnce:()=>an,LoopPingPong:()=>Hn,LoopRepeat:()=>fn,MOUSE:()=>u8,Material:()=>mB,MaterialLoader:()=>te,MathUtils:()=>cc,Matrix2:()=>Zt,Matrix3:()=>PB,Matrix4:()=>ZA,MaxEquation:()=>Zs,Mesh:()=>zB,MeshBasicMaterial:()=>wQ,MeshDepthMaterial:()=>eg,MeshDistanceMaterial:()=>Cg,MeshLambertMaterial:()=>VE,MeshMatcapMaterial:()=>ZE,MeshNormalMaterial:()=>XE,MeshPhongMaterial:()=>KE,MeshPhysicalMaterial:()=>bE,MeshStandardMaterial:()=>Eg,MeshToonMaterial:()=>JE,MinEquation:()=>Vs,MirroredRepeatWrapping:()=>YD,MixOperation:()=>tn,MultiplyBlending:()=>Fo,MultiplyOperation:()=>cg,NearestFilter:()=>$B,NearestMipMapLinearFilter:()=>p8,NearestMipMapNearestFilter:()=>d8,NearestMipmapLinearFilter:()=>Zw,NearestMipmapNearestFilter:()=>Mo,NeutralToneMapping:()=>Fn,NeverCompare:()=>jn,NeverDepth:()=>re,NeverStencilFunc:()=>Z8,NoBlending:()=>rQ,NoColorSpace:()=>XP,NoToneMapping:()=>FQ,NormalAnimationBlendMode:()=>gC,NormalBlending:()=>Bw,NotEqualCompare:()=>zn,NotEqualDepth:()=>Te,NotEqualStencilFunc:()=>Bc,NumberKeyframeTrack:()=>Cw,Object3D:()=>cB,ObjectLoader:()=>kt,ObjectSpaceNormalMap:()=>ln,OctahedronGeometry:()=>Dg,OneFactor:()=>_s,OneMinusConstantAlphaFactor:()=>Cn,OneMinusConstantColorFactor:()=>En,OneMinusDstAlphaFactor:()=>Pn,OneMinusDstColorFactor:()=>wn,OneMinusSrcAlphaFactor:()=>QE,OneMinusSrcColorFactor:()=>An,OrthographicCamera:()=>Xw,PCFShadowMap:()=>ho,PCFSoftShadowMap:()=>bs,PMREMGenerator:()=>eC,Path:()=>bw,PerspectiveCamera:()=>SB,Plane:()=>AQ,PlaneGeometry:()=>Jw,PlaneHelper:()=>Co,PointLight:()=>we,PointLightHelper:()=>Bo,Points:()=>FE,PointsMaterial:()=>XD,PolarGridHelper:()=>wo,PolyhedronGeometry:()=>GQ,PositionalAudio:()=>Gt,PropertyBinding:()=>IB,PropertyMixer:()=>he,QuadraticBezierCurve:()=>Bg,QuadraticBezierCurve3:()=>Pg,Quaternion:()=>PP,QuaternionKeyframeTrack:()=>tw,QuaternionLinearInterpolant:()=>Ae,RED_GREEN_RGTC2_Format:()=>wC,RED_RGTC1_Format:()=>PC,REVISION:()=>ys,RGBADepthPacking:()=>Un,RGBAFormat:()=>eP,RGBAIntegerFormat:()=>ze,RGBA_ASTC_10x10_Format:()=>Ze,RGBA_ASTC_10x5_Format:()=>Je,RGBA_ASTC_10x6_Format:()=>Xe,RGBA_ASTC_10x8_Format:()=>Ve,RGBA_ASTC_12x10_Format:()=>qe,RGBA_ASTC_12x12_Format:()=>_e,RGBA_ASTC_4x4_Format:()=>Se,RGBA_ASTC_5x4_Format:()=>Oe,RGBA_ASTC_5x5_Format:()=>Le,RGBA_ASTC_6x5_Format:()=>ye,RGBA_ASTC_6x6_Format:()=>We,RGBA_ASTC_8x5_Format:()=>me,RGBA_ASTC_8x6_Format:()=>be,RGBA_ASTC_8x8_Format:()=>Ke,RGBA_BPTC_Format:()=>$e,RGBA_ETC2_EAC_Format:()=>Ne,RGBA_PVRTC_2BPPV1_Format:()=>ve,RGBA_PVRTC_4BPPV1_Format:()=>pe,RGBA_S3TC_DXT1_Format:()=>ag,RGBA_S3TC_DXT3_Format:()=>fg,RGBA_S3TC_DXT5_Format:()=>Hg,RGBDepthPacking:()=>L8,RGBFormat:()=>lo,RGBIntegerFormat:()=>G8,RGB_BPTC_SIGNED_Format:()=>AC,RGB_BPTC_UNSIGNED_Format:()=>BC,RGB_ETC1_Format:()=>Ye,RGB_ETC2_Format:()=>Ge,RGB_PVRTC_2BPPV1_Format:()=>de,RGB_PVRTC_4BPPV1_Format:()=>ke,RGB_S3TC_DXT1_Format:()=>Mg,RGDepthPacking:()=>y8,RGFormat:()=>jo,RGIntegerFormat:()=>xe,RawShaderMaterial:()=>mE,Ray:()=>pQ,Raycaster:()=>Kt,RectAreaLight:()=>Ee,RedFormat:()=>ue,RedIntegerFormat:()=>Fg,ReinhardToneMapping:()=>nn,RenderTarget:()=>WD,RenderTarget3D:()=>Lt,RepeatWrapping:()=>Qw,ReplaceStencilOp:()=>m8,ReverseSubtractEquation:()=>Xs,RingGeometry:()=>YE,SIGNED_RED_GREEN_RGTC2_Format:()=>DC,SIGNED_RED_RGTC1_Format:()=>QC,SRGBColorSpace:()=>BP,SRGBTransfer:()=>rB,Scene:()=>tE,ShaderChunk:()=>EB,ShaderLib:()=>eQ,ShaderMaterial:()=>CP,ShadowMaterial:()=>WE,Shape:()=>iQ,ShapeGeometry:()=>GE,ShapePath:()=>so,ShapeUtils:()=>bP,ShortType:()=>fo,Skeleton:()=>iE,SkeletonHelper:()=>Ao,SkinnedMesh:()=>nE,Source:()=>PQ,Sphere:()=>LB,SphereGeometry:()=>gg,Spherical:()=>Xt,SphericalHarmonics3:()=>ee,SplineCurve:()=>Qg,SpotLight:()=>Qe,SpotLightHelper:()=>$t,Sprite:()=>oE,SpriteMaterial:()=>KD,SrcAlphaFactor:()=>PE,SrcAlphaSaturateFactor:()=>Dn,SrcColorFactor:()=>$s,StaticCopyUsage:()=>ec,StaticDrawUsage:()=>OD,StaticReadUsage:()=>Dc,StereoCamera:()=>vt,StreamCopyUsage:()=>tc,StreamDrawUsage:()=>wc,StreamReadUsage:()=>Ec,StringKeyframeTrack:()=>IQ,SubtractEquation:()=>Js,SubtractiveBlending:()=>ro,TOUCH:()=>x8,TangentSpaceNormalMap:()=>SQ,TetrahedronGeometry:()=>NE,Texture:()=>xB,TextureLoader:()=>zt,TextureUtils:()=>io,Timer:()=>Jt,TimestampQuery:()=>sc,TorusGeometry:()=>SE,TorusKnotGeometry:()=>OE,Triangle:()=>BQ,TriangleFanDrawMode:()=>O8,TriangleStripDrawMode:()=>S8,TrianglesDrawMode:()=>N8,TubeGeometry:()=>LE,UVMapping:()=>Ue,Uint16BufferAttribute:()=>mD,Uint32BufferAttribute:()=>bD,Uint8BufferAttribute:()=>nt,Uint8ClampedBufferAttribute:()=>it,Uniform:()=>yt,UniformsGroup:()=>Wt,UniformsLib:()=>GA,UniformsUtils:()=>Nn,UnsignedByteType:()=>JP,UnsignedInt101111Type:()=>To,UnsignedInt248Type:()=>$w,UnsignedInt5999Type:()=>Ho,UnsignedIntType:()=>aQ,UnsignedShort4444Type:()=>je,UnsignedShort5551Type:()=>Re,UnsignedShortType:()=>qw,VSMShadowMap:()=>EQ,Vector2:()=>HA,Vector3:()=>Y,Vector4:()=>nB,VectorKeyframeTrack:()=>ow,VideoFrameTexture:()=>Mt,VideoTexture:()=>ME,WebGL3DRenderTarget:()=>tt,WebGLArrayRenderTarget:()=>Ct,WebGLCoordinateSystem:()=>HP,WebGLCubeRenderTarget:()=>EE,WebGLRenderTarget:()=>pP,WebGLRenderer:()=>wi,WebGLUtils:()=>Ah,WebGPUCoordinateSystem:()=>vw,WebXRController:()=>Lw,WireframeGeometry:()=>yE,WrapAroundEnding:()=>ND,ZeroCurvatureEnding:()=>$Q,ZeroFactor:()=>qs,ZeroSlopeEnding:()=>Aw,ZeroStencilOp:()=>W8,createCanvasElement:()=>Yn});var ys="180",u8={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},x8={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Ws=0,co=1,ms=2,z8=3,k8=0,ho=1,bs=2,EQ=3,cQ=0,tP=1,YP=2,rQ=0,Bw=1,Io=2,ro=3,Fo=4,Ks=5,dQ=100,Js=101,Xs=102,Vs=103,Zs=104,qs=200,_s=201,$s=202,An=203,PE=204,QE=205,Bn=206,Pn=207,Qn=208,wn=209,Dn=210,gn=211,En=212,en=213,Cn=214,re=0,Fe=1,Me=2,Pw=3,ae=4,fe=5,He=6,Te=7,cg=0,tn=1,on=2,FQ=0,sn=1,nn=2,cn=3,hn=4,In=5,rn=6,Fn=7,Et="attached",Mn="detached",Ue=300,MQ=301,NQ=302,hg=303,Ig=304,Vw=306,Qw=1e3,IP=1001,YD=1002,$B=1003,Mo=1004,d8=1004,Zw=1005,p8=1005,OB=1006,rg=1007,v8=1007,GP=1008,Y8=1008,JP=1009,ao=1010,fo=1011,qw=1012,le=1013,aQ=1014,rP=1015,_w=1016,je=1017,Re=1018,$w=1020,Ho=35902,To=35899,Uo=1021,lo=1022,eP=1023,pw=1026,AD=1027,ue=1028,Fg=1029,jo=1030,xe=1031,G8=1032,ze=1033,Mg=33776,ag=33777,fg=33778,Hg=33779,ke=35840,de=35841,pe=35842,ve=35843,Ye=36196,Ge=37492,Ne=37496,Se=37808,Oe=37809,Le=37810,ye=37811,We=37812,me=37813,be=37814,Ke=37815,Je=37816,Xe=37817,Ve=37818,Ze=37819,qe=37820,_e=37821,$e=36492,AC=36494,BC=36495,PC=36283,QC=36284,wC=36285,DC=36286,an=2200,fn=2201,Hn=2202,GD=2300,wE=2301,_g=2302,$Q=2400,Aw=2401,ND=2402,gC=2500,Ro=2501,N8=0,S8=1,O8=2,Tn=3200,Un=3201,L8=3202,y8=3203,SQ=0,ln=1,XP="",BP="srgb",ww="srgb-linear",SD="linear",rB="srgb",W8=0,_Q=7680,m8=7681,b8=7682,K8=7683,J8=34055,X8=34056,V8=5386,Z8=512,q8=513,_8=514,$8=515,Ac=516,Bc=517,Pc=518,et=519,jn=512,Rn=513,un=514,uo=515,xn=516,zn=517,kn=518,dn=519,OD=35044,Qc=35048,wc=35040,Dc=35045,gc=35049,Ec=35041,ec=35046,Cc=35050,tc=35042,oc="100",xo="300 es",HP=2e3,vw=2001,sc={COMPUTE:"compute",RENDER:"render"},nc={PERSPECTIVE:"perspective",LINEAR:"linear",FLAT:"flat"},ic={NORMAL:"normal",CENTROID:"centroid",SAMPLE:"sample",FIRST:"first",EITHER:"either"},dP=class{addEventListener(A,B){this._listeners===void 0&&(this._listeners={});let P=this._listeners;P[A]===void 0&&(P[A]=[]),P[A].indexOf(B)===-1&&P[A].push(B)}hasEventListener(A,B){let P=this._listeners;return P===void 0?!1:P[A]!==void 0&&P[A].indexOf(B)!==-1}removeEventListener(A,B){let P=this._listeners;if(P===void 0)return;let Q=P[A];if(Q!==void 0){let D=Q.indexOf(B);D!==-1&&Q.splice(D,1)}}dispatchEvent(A){let B=this._listeners;if(B===void 0)return;let P=B[A.type];if(P!==void 0){A.target=this;let Q=P.slice(0);for(let D=0,g=Q.length;D<g;D++)Q[D].call(this,A);A.target=null}}},DP=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],fi=1234567,dw=Math.PI/180,Yw=180/Math.PI;function zP(){let w=Math.random()*4294967295|0,A=Math.random()*4294967295|0,B=Math.random()*4294967295|0,P=Math.random()*4294967295|0;return(DP[w&255]+DP[w>>8&255]+DP[w>>16&255]+DP[w>>24&255]+"-"+DP[A&255]+DP[A>>8&255]+"-"+DP[A>>16&15|64]+DP[A>>24&255]+"-"+DP[B&63|128]+DP[B>>8&255]+"-"+DP[B>>16&255]+DP[B>>24&255]+DP[P&255]+DP[P>>8&255]+DP[P>>16&255]+DP[P>>24&255]).toLowerCase()}function _A(w,A,B){return Math.max(A,Math.min(B,w))}function pn(w,A){return(w%A+A)%A}function yI(w,A,B,P,Q){return P+(w-A)*(Q-P)/(B-A)}function WI(w,A,B){return w!==A?(B-w)/(A-w):0}function $g(w,A,B){return(1-B)*w+B*A}function mI(w,A,B,P){return $g(w,A,1-Math.exp(-B*P))}function bI(w,A=1){return A-Math.abs(pn(w,A*2)-A)}function KI(w,A,B){return w<=A?0:w>=B?1:(w=(w-A)/(B-A),w*w*(3-2*w))}function JI(w,A,B){return w<=A?0:w>=B?1:(w=(w-A)/(B-A),w*w*w*(w*(w*6-15)+10))}function XI(w,A){return w+Math.floor(Math.random()*(A-w+1))}function VI(w,A){return w+Math.random()*(A-w)}function ZI(w){return w*(.5-Math.random())}function qI(w){w!==void 0&&(fi=w);let A=fi+=1831565813;return A=Math.imul(A^A>>>15,A|1),A^=A+Math.imul(A^A>>>7,A|61),((A^A>>>14)>>>0)/4294967296}function _I(w){return w*dw}function $I(w){return w*Yw}function Ar(w){return(w&w-1)===0&&w!==0}function Br(w){return Math.pow(2,Math.ceil(Math.log(w)/Math.LN2))}function Pr(w){return Math.pow(2,Math.floor(Math.log(w)/Math.LN2))}function Qr(w,A,B,P,Q){let D=Math.cos,g=Math.sin,E=D(B/2),e=g(B/2),C=D((A+P)/2),t=g((A+P)/2),o=D((A-P)/2),s=g((A-P)/2),n=D((P-A)/2),i=g((P-A)/2);switch(Q){case"XYX":w.set(E*t,e*o,e*s,E*C);break;case"YZY":w.set(e*s,E*t,e*o,E*C);break;case"ZXZ":w.set(e*o,e*s,E*t,E*C);break;case"XZX":w.set(E*t,e*i,e*n,E*C);break;case"YXY":w.set(e*n,E*t,e*i,E*C);break;case"ZYZ":w.set(e*i,e*n,E*t,E*C);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+Q)}}function hP(w,A){switch(A.constructor){case Float32Array:return w;case Uint32Array:return w/4294967295;case Uint16Array:return w/65535;case Uint8Array:return w/255;case Int32Array:return Math.max(w/2147483647,-1);case Int16Array:return Math.max(w/32767,-1);case Int8Array:return Math.max(w/127,-1);default:throw new Error("Invalid component type.")}}function wB(w,A){switch(A.constructor){case Float32Array:return w;case Uint32Array:return Math.round(w*4294967295);case Uint16Array:return Math.round(w*65535);case Uint8Array:return Math.round(w*255);case Int32Array:return Math.round(w*2147483647);case Int16Array:return Math.round(w*32767);case Int8Array:return Math.round(w*127);default:throw new Error("Invalid component type.")}}var cc={DEG2RAD:dw,RAD2DEG:Yw,generateUUID:zP,clamp:_A,euclideanModulo:pn,mapLinear:yI,inverseLerp:WI,lerp:$g,damp:mI,pingpong:bI,smoothstep:KI,smootherstep:JI,randInt:XI,randFloat:VI,randFloatSpread:ZI,seededRandom:qI,degToRad:_I,radToDeg:$I,isPowerOfTwo:Ar,ceilPowerOfTwo:Br,floorPowerOfTwo:Pr,setQuaternionFromProperEuler:Qr,normalize:wB,denormalize:hP},HA=class w{constructor(A=0,B=0){w.prototype.isVector2=!0,this.x=A,this.y=B}get width(){return this.x}set width(A){this.x=A}get height(){return this.y}set height(A){this.y=A}set(A,B){return this.x=A,this.y=B,this}setScalar(A){return this.x=A,this.y=A,this}setX(A){return this.x=A,this}setY(A){return this.y=A,this}setComponent(A,B){switch(A){case 0:this.x=B;break;case 1:this.y=B;break;default:throw new Error("index is out of range: "+A)}return this}getComponent(A){switch(A){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+A)}}clone(){return new this.constructor(this.x,this.y)}copy(A){return this.x=A.x,this.y=A.y,this}add(A){return this.x+=A.x,this.y+=A.y,this}addScalar(A){return this.x+=A,this.y+=A,this}addVectors(A,B){return this.x=A.x+B.x,this.y=A.y+B.y,this}addScaledVector(A,B){return this.x+=A.x*B,this.y+=A.y*B,this}sub(A){return this.x-=A.x,this.y-=A.y,this}subScalar(A){return this.x-=A,this.y-=A,this}subVectors(A,B){return this.x=A.x-B.x,this.y=A.y-B.y,this}multiply(A){return this.x*=A.x,this.y*=A.y,this}multiplyScalar(A){return this.x*=A,this.y*=A,this}divide(A){return this.x/=A.x,this.y/=A.y,this}divideScalar(A){return this.multiplyScalar(1/A)}applyMatrix3(A){let B=this.x,P=this.y,Q=A.elements;return this.x=Q[0]*B+Q[3]*P+Q[6],this.y=Q[1]*B+Q[4]*P+Q[7],this}min(A){return this.x=Math.min(this.x,A.x),this.y=Math.min(this.y,A.y),this}max(A){return this.x=Math.max(this.x,A.x),this.y=Math.max(this.y,A.y),this}clamp(A,B){return this.x=_A(this.x,A.x,B.x),this.y=_A(this.y,A.y,B.y),this}clampScalar(A,B){return this.x=_A(this.x,A,B),this.y=_A(this.y,A,B),this}clampLength(A,B){let P=this.length();return this.divideScalar(P||1).multiplyScalar(_A(P,A,B))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(A){return this.x*A.x+this.y*A.y}cross(A){return this.x*A.y-this.y*A.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(A){let B=Math.sqrt(this.lengthSq()*A.lengthSq());if(B===0)return Math.PI/2;let P=this.dot(A)/B;return Math.acos(_A(P,-1,1))}distanceTo(A){return Math.sqrt(this.distanceToSquared(A))}distanceToSquared(A){let B=this.x-A.x,P=this.y-A.y;return B*B+P*P}manhattanDistanceTo(A){return Math.abs(this.x-A.x)+Math.abs(this.y-A.y)}setLength(A){return this.normalize().multiplyScalar(A)}lerp(A,B){return this.x+=(A.x-this.x)*B,this.y+=(A.y-this.y)*B,this}lerpVectors(A,B,P){return this.x=A.x+(B.x-A.x)*P,this.y=A.y+(B.y-A.y)*P,this}equals(A){return A.x===this.x&&A.y===this.y}fromArray(A,B=0){return this.x=A[B],this.y=A[B+1],this}toArray(A=[],B=0){return A[B]=this.x,A[B+1]=this.y,A}fromBufferAttribute(A,B){return this.x=A.getX(B),this.y=A.getY(B),this}rotateAround(A,B){let P=Math.cos(B),Q=Math.sin(B),D=this.x-A.x,g=this.y-A.y;return this.x=D*P-g*Q+A.x,this.y=D*Q+g*P+A.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},PP=class{constructor(A=0,B=0,P=0,Q=1){this.isQuaternion=!0,this._x=A,this._y=B,this._z=P,this._w=Q}static slerpFlat(A,B,P,Q,D,g,E){let e=P[Q+0],C=P[Q+1],t=P[Q+2],o=P[Q+3],s=D[g+0],n=D[g+1],i=D[g+2],I=D[g+3];if(E===0){A[B+0]=e,A[B+1]=C,A[B+2]=t,A[B+3]=o;return}if(E===1){A[B+0]=s,A[B+1]=n,A[B+2]=i,A[B+3]=I;return}if(o!==I||e!==s||C!==n||t!==i){let h=1-E,c=e*s+C*n+t*i+o*I,r=c>=0?1:-1,F=1-c*c;if(F>Number.EPSILON){let j=Math.sqrt(F),U=Math.atan2(j,c*r);h=Math.sin(h*U)/j,E=Math.sin(E*U)/j}let M=E*r;if(e=e*h+s*M,C=C*h+n*M,t=t*h+i*M,o=o*h+I*M,h===1-E){let j=1/Math.sqrt(e*e+C*C+t*t+o*o);e*=j,C*=j,t*=j,o*=j}}A[B]=e,A[B+1]=C,A[B+2]=t,A[B+3]=o}static multiplyQuaternionsFlat(A,B,P,Q,D,g){let E=P[Q],e=P[Q+1],C=P[Q+2],t=P[Q+3],o=D[g],s=D[g+1],n=D[g+2],i=D[g+3];return A[B]=E*i+t*o+e*n-C*s,A[B+1]=e*i+t*s+C*o-E*n,A[B+2]=C*i+t*n+E*s-e*o,A[B+3]=t*i-E*o-e*s-C*n,A}get x(){return this._x}set x(A){this._x=A,this._onChangeCallback()}get y(){return this._y}set y(A){this._y=A,this._onChangeCallback()}get z(){return this._z}set z(A){this._z=A,this._onChangeCallback()}get w(){return this._w}set w(A){this._w=A,this._onChangeCallback()}set(A,B,P,Q){return this._x=A,this._y=B,this._z=P,this._w=Q,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(A){return this._x=A.x,this._y=A.y,this._z=A.z,this._w=A.w,this._onChangeCallback(),this}setFromEuler(A,B=!0){let P=A._x,Q=A._y,D=A._z,g=A._order,E=Math.cos,e=Math.sin,C=E(P/2),t=E(Q/2),o=E(D/2),s=e(P/2),n=e(Q/2),i=e(D/2);switch(g){case"XYZ":this._x=s*t*o+C*n*i,this._y=C*n*o-s*t*i,this._z=C*t*i+s*n*o,this._w=C*t*o-s*n*i;break;case"YXZ":this._x=s*t*o+C*n*i,this._y=C*n*o-s*t*i,this._z=C*t*i-s*n*o,this._w=C*t*o+s*n*i;break;case"ZXY":this._x=s*t*o-C*n*i,this._y=C*n*o+s*t*i,this._z=C*t*i+s*n*o,this._w=C*t*o-s*n*i;break;case"ZYX":this._x=s*t*o-C*n*i,this._y=C*n*o+s*t*i,this._z=C*t*i-s*n*o,this._w=C*t*o+s*n*i;break;case"YZX":this._x=s*t*o+C*n*i,this._y=C*n*o+s*t*i,this._z=C*t*i-s*n*o,this._w=C*t*o-s*n*i;break;case"XZY":this._x=s*t*o-C*n*i,this._y=C*n*o-s*t*i,this._z=C*t*i+s*n*o,this._w=C*t*o+s*n*i;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+g)}return B===!0&&this._onChangeCallback(),this}setFromAxisAngle(A,B){let P=B/2,Q=Math.sin(P);return this._x=A.x*Q,this._y=A.y*Q,this._z=A.z*Q,this._w=Math.cos(P),this._onChangeCallback(),this}setFromRotationMatrix(A){let B=A.elements,P=B[0],Q=B[4],D=B[8],g=B[1],E=B[5],e=B[9],C=B[2],t=B[6],o=B[10],s=P+E+o;if(s>0){let n=.5/Math.sqrt(s+1);this._w=.25/n,this._x=(t-e)*n,this._y=(D-C)*n,this._z=(g-Q)*n}else if(P>E&&P>o){let n=2*Math.sqrt(1+P-E-o);this._w=(t-e)/n,this._x=.25*n,this._y=(Q+g)/n,this._z=(D+C)/n}else if(E>o){let n=2*Math.sqrt(1+E-P-o);this._w=(D-C)/n,this._x=(Q+g)/n,this._y=.25*n,this._z=(e+t)/n}else{let n=2*Math.sqrt(1+o-P-E);this._w=(g-Q)/n,this._x=(D+C)/n,this._y=(e+t)/n,this._z=.25*n}return this._onChangeCallback(),this}setFromUnitVectors(A,B){let P=A.dot(B)+1;return P<1e-8?(P=0,Math.abs(A.x)>Math.abs(A.z)?(this._x=-A.y,this._y=A.x,this._z=0,this._w=P):(this._x=0,this._y=-A.z,this._z=A.y,this._w=P)):(this._x=A.y*B.z-A.z*B.y,this._y=A.z*B.x-A.x*B.z,this._z=A.x*B.y-A.y*B.x,this._w=P),this.normalize()}angleTo(A){return 2*Math.acos(Math.abs(_A(this.dot(A),-1,1)))}rotateTowards(A,B){let P=this.angleTo(A);if(P===0)return this;let Q=Math.min(1,B/P);return this.slerp(A,Q),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(A){return this._x*A._x+this._y*A._y+this._z*A._z+this._w*A._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let A=this.length();return A===0?(this._x=0,this._y=0,this._z=0,this._w=1):(A=1/A,this._x=this._x*A,this._y=this._y*A,this._z=this._z*A,this._w=this._w*A),this._onChangeCallback(),this}multiply(A){return this.multiplyQuaternions(this,A)}premultiply(A){return this.multiplyQuaternions(A,this)}multiplyQuaternions(A,B){let P=A._x,Q=A._y,D=A._z,g=A._w,E=B._x,e=B._y,C=B._z,t=B._w;return this._x=P*t+g*E+Q*C-D*e,this._y=Q*t+g*e+D*E-P*C,this._z=D*t+g*C+P*e-Q*E,this._w=g*t-P*E-Q*e-D*C,this._onChangeCallback(),this}slerp(A,B){if(B===0)return this;if(B===1)return this.copy(A);let P=this._x,Q=this._y,D=this._z,g=this._w,E=g*A._w+P*A._x+Q*A._y+D*A._z;if(E<0?(this._w=-A._w,this._x=-A._x,this._y=-A._y,this._z=-A._z,E=-E):this.copy(A),E>=1)return this._w=g,this._x=P,this._y=Q,this._z=D,this;let e=1-E*E;if(e<=Number.EPSILON){let n=1-B;return this._w=n*g+B*this._w,this._x=n*P+B*this._x,this._y=n*Q+B*this._y,this._z=n*D+B*this._z,this.normalize(),this}let C=Math.sqrt(e),t=Math.atan2(C,E),o=Math.sin((1-B)*t)/C,s=Math.sin(B*t)/C;return this._w=g*o+this._w*s,this._x=P*o+this._x*s,this._y=Q*o+this._y*s,this._z=D*o+this._z*s,this._onChangeCallback(),this}slerpQuaternions(A,B,P){return this.copy(A).slerp(B,P)}random(){let A=2*Math.PI*Math.random(),B=2*Math.PI*Math.random(),P=Math.random(),Q=Math.sqrt(1-P),D=Math.sqrt(P);return this.set(Q*Math.sin(A),Q*Math.cos(A),D*Math.sin(B),D*Math.cos(B))}equals(A){return A._x===this._x&&A._y===this._y&&A._z===this._z&&A._w===this._w}fromArray(A,B=0){return this._x=A[B],this._y=A[B+1],this._z=A[B+2],this._w=A[B+3],this._onChangeCallback(),this}toArray(A=[],B=0){return A[B]=this._x,A[B+1]=this._y,A[B+2]=this._z,A[B+3]=this._w,A}fromBufferAttribute(A,B){return this._x=A.getX(B),this._y=A.getY(B),this._z=A.getZ(B),this._w=A.getW(B),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(A){return this._onChangeCallback=A,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Y=class w{constructor(A=0,B=0,P=0){w.prototype.isVector3=!0,this.x=A,this.y=B,this.z=P}set(A,B,P){return P===void 0&&(P=this.z),this.x=A,this.y=B,this.z=P,this}setScalar(A){return this.x=A,this.y=A,this.z=A,this}setX(A){return this.x=A,this}setY(A){return this.y=A,this}setZ(A){return this.z=A,this}setComponent(A,B){switch(A){case 0:this.x=B;break;case 1:this.y=B;break;case 2:this.z=B;break;default:throw new Error("index is out of range: "+A)}return this}getComponent(A){switch(A){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+A)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(A){return this.x=A.x,this.y=A.y,this.z=A.z,this}add(A){return this.x+=A.x,this.y+=A.y,this.z+=A.z,this}addScalar(A){return this.x+=A,this.y+=A,this.z+=A,this}addVectors(A,B){return this.x=A.x+B.x,this.y=A.y+B.y,this.z=A.z+B.z,this}addScaledVector(A,B){return this.x+=A.x*B,this.y+=A.y*B,this.z+=A.z*B,this}sub(A){return this.x-=A.x,this.y-=A.y,this.z-=A.z,this}subScalar(A){return this.x-=A,this.y-=A,this.z-=A,this}subVectors(A,B){return this.x=A.x-B.x,this.y=A.y-B.y,this.z=A.z-B.z,this}multiply(A){return this.x*=A.x,this.y*=A.y,this.z*=A.z,this}multiplyScalar(A){return this.x*=A,this.y*=A,this.z*=A,this}multiplyVectors(A,B){return this.x=A.x*B.x,this.y=A.y*B.y,this.z=A.z*B.z,this}applyEuler(A){return this.applyQuaternion(Hi.setFromEuler(A))}applyAxisAngle(A,B){return this.applyQuaternion(Hi.setFromAxisAngle(A,B))}applyMatrix3(A){let B=this.x,P=this.y,Q=this.z,D=A.elements;return this.x=D[0]*B+D[3]*P+D[6]*Q,this.y=D[1]*B+D[4]*P+D[7]*Q,this.z=D[2]*B+D[5]*P+D[8]*Q,this}applyNormalMatrix(A){return this.applyMatrix3(A).normalize()}applyMatrix4(A){let B=this.x,P=this.y,Q=this.z,D=A.elements,g=1/(D[3]*B+D[7]*P+D[11]*Q+D[15]);return this.x=(D[0]*B+D[4]*P+D[8]*Q+D[12])*g,this.y=(D[1]*B+D[5]*P+D[9]*Q+D[13])*g,this.z=(D[2]*B+D[6]*P+D[10]*Q+D[14])*g,this}applyQuaternion(A){let B=this.x,P=this.y,Q=this.z,D=A.x,g=A.y,E=A.z,e=A.w,C=2*(g*Q-E*P),t=2*(E*B-D*Q),o=2*(D*P-g*B);return this.x=B+e*C+g*o-E*t,this.y=P+e*t+E*C-D*o,this.z=Q+e*o+D*t-g*C,this}project(A){return this.applyMatrix4(A.matrixWorldInverse).applyMatrix4(A.projectionMatrix)}unproject(A){return this.applyMatrix4(A.projectionMatrixInverse).applyMatrix4(A.matrixWorld)}transformDirection(A){let B=this.x,P=this.y,Q=this.z,D=A.elements;return this.x=D[0]*B+D[4]*P+D[8]*Q,this.y=D[1]*B+D[5]*P+D[9]*Q,this.z=D[2]*B+D[6]*P+D[10]*Q,this.normalize()}divide(A){return this.x/=A.x,this.y/=A.y,this.z/=A.z,this}divideScalar(A){return this.multiplyScalar(1/A)}min(A){return this.x=Math.min(this.x,A.x),this.y=Math.min(this.y,A.y),this.z=Math.min(this.z,A.z),this}max(A){return this.x=Math.max(this.x,A.x),this.y=Math.max(this.y,A.y),this.z=Math.max(this.z,A.z),this}clamp(A,B){return this.x=_A(this.x,A.x,B.x),this.y=_A(this.y,A.y,B.y),this.z=_A(this.z,A.z,B.z),this}clampScalar(A,B){return this.x=_A(this.x,A,B),this.y=_A(this.y,A,B),this.z=_A(this.z,A,B),this}clampLength(A,B){let P=this.length();return this.divideScalar(P||1).multiplyScalar(_A(P,A,B))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(A){return this.x*A.x+this.y*A.y+this.z*A.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(A){return this.normalize().multiplyScalar(A)}lerp(A,B){return this.x+=(A.x-this.x)*B,this.y+=(A.y-this.y)*B,this.z+=(A.z-this.z)*B,this}lerpVectors(A,B,P){return this.x=A.x+(B.x-A.x)*P,this.y=A.y+(B.y-A.y)*P,this.z=A.z+(B.z-A.z)*P,this}cross(A){return this.crossVectors(this,A)}crossVectors(A,B){let P=A.x,Q=A.y,D=A.z,g=B.x,E=B.y,e=B.z;return this.x=Q*e-D*E,this.y=D*g-P*e,this.z=P*E-Q*g,this}projectOnVector(A){let B=A.lengthSq();if(B===0)return this.set(0,0,0);let P=A.dot(this)/B;return this.copy(A).multiplyScalar(P)}projectOnPlane(A){return Ko.copy(this).projectOnVector(A),this.sub(Ko)}reflect(A){return this.sub(Ko.copy(A).multiplyScalar(2*this.dot(A)))}angleTo(A){let B=Math.sqrt(this.lengthSq()*A.lengthSq());if(B===0)return Math.PI/2;let P=this.dot(A)/B;return Math.acos(_A(P,-1,1))}distanceTo(A){return Math.sqrt(this.distanceToSquared(A))}distanceToSquared(A){let B=this.x-A.x,P=this.y-A.y,Q=this.z-A.z;return B*B+P*P+Q*Q}manhattanDistanceTo(A){return Math.abs(this.x-A.x)+Math.abs(this.y-A.y)+Math.abs(this.z-A.z)}setFromSpherical(A){return this.setFromSphericalCoords(A.radius,A.phi,A.theta)}setFromSphericalCoords(A,B,P){let Q=Math.sin(B)*A;return this.x=Q*Math.sin(P),this.y=Math.cos(B)*A,this.z=Q*Math.cos(P),this}setFromCylindrical(A){return this.setFromCylindricalCoords(A.radius,A.theta,A.y)}setFromCylindricalCoords(A,B,P){return this.x=A*Math.sin(B),this.y=P,this.z=A*Math.cos(B),this}setFromMatrixPosition(A){let B=A.elements;return this.x=B[12],this.y=B[13],this.z=B[14],this}setFromMatrixScale(A){let B=this.setFromMatrixColumn(A,0).length(),P=this.setFromMatrixColumn(A,1).length(),Q=this.setFromMatrixColumn(A,2).length();return this.x=B,this.y=P,this.z=Q,this}setFromMatrixColumn(A,B){return this.fromArray(A.elements,B*4)}setFromMatrix3Column(A,B){return this.fromArray(A.elements,B*3)}setFromEuler(A){return this.x=A._x,this.y=A._y,this.z=A._z,this}setFromColor(A){return this.x=A.r,this.y=A.g,this.z=A.b,this}equals(A){return A.x===this.x&&A.y===this.y&&A.z===this.z}fromArray(A,B=0){return this.x=A[B],this.y=A[B+1],this.z=A[B+2],this}toArray(A=[],B=0){return A[B]=this.x,A[B+1]=this.y,A[B+2]=this.z,A}fromBufferAttribute(A,B){return this.x=A.getX(B),this.y=A.getY(B),this.z=A.getZ(B),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let A=Math.random()*Math.PI*2,B=Math.random()*2-1,P=Math.sqrt(1-B*B);return this.x=P*Math.cos(A),this.y=B,this.z=P*Math.sin(A),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ko=new Y,Hi=new PP,PB=class w{constructor(A,B,P,Q,D,g,E,e,C){w.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],A!==void 0&&this.set(A,B,P,Q,D,g,E,e,C)}set(A,B,P,Q,D,g,E,e,C){let t=this.elements;return t[0]=A,t[1]=Q,t[2]=E,t[3]=B,t[4]=D,t[5]=e,t[6]=P,t[7]=g,t[8]=C,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(A){let B=this.elements,P=A.elements;return B[0]=P[0],B[1]=P[1],B[2]=P[2],B[3]=P[3],B[4]=P[4],B[5]=P[5],B[6]=P[6],B[7]=P[7],B[8]=P[8],this}extractBasis(A,B,P){return A.setFromMatrix3Column(this,0),B.setFromMatrix3Column(this,1),P.setFromMatrix3Column(this,2),this}setFromMatrix4(A){let B=A.elements;return this.set(B[0],B[4],B[8],B[1],B[5],B[9],B[2],B[6],B[10]),this}multiply(A){return this.multiplyMatrices(this,A)}premultiply(A){return this.multiplyMatrices(A,this)}multiplyMatrices(A,B){let P=A.elements,Q=B.elements,D=this.elements,g=P[0],E=P[3],e=P[6],C=P[1],t=P[4],o=P[7],s=P[2],n=P[5],i=P[8],I=Q[0],h=Q[3],c=Q[6],r=Q[1],F=Q[4],M=Q[7],j=Q[2],U=Q[5],d=Q[8];return D[0]=g*I+E*r+e*j,D[3]=g*h+E*F+e*U,D[6]=g*c+E*M+e*d,D[1]=C*I+t*r+o*j,D[4]=C*h+t*F+o*U,D[7]=C*c+t*M+o*d,D[2]=s*I+n*r+i*j,D[5]=s*h+n*F+i*U,D[8]=s*c+n*M+i*d,this}multiplyScalar(A){let B=this.elements;return B[0]*=A,B[3]*=A,B[6]*=A,B[1]*=A,B[4]*=A,B[7]*=A,B[2]*=A,B[5]*=A,B[8]*=A,this}determinant(){let A=this.elements,B=A[0],P=A[1],Q=A[2],D=A[3],g=A[4],E=A[5],e=A[6],C=A[7],t=A[8];return B*g*t-B*E*C-P*D*t+P*E*e+Q*D*C-Q*g*e}invert(){let A=this.elements,B=A[0],P=A[1],Q=A[2],D=A[3],g=A[4],E=A[5],e=A[6],C=A[7],t=A[8],o=t*g-E*C,s=E*e-t*D,n=C*D-g*e,i=B*o+P*s+Q*n;if(i===0)return this.set(0,0,0,0,0,0,0,0,0);let I=1/i;return A[0]=o*I,A[1]=(Q*C-t*P)*I,A[2]=(E*P-Q*g)*I,A[3]=s*I,A[4]=(t*B-Q*e)*I,A[5]=(Q*D-E*B)*I,A[6]=n*I,A[7]=(P*e-C*B)*I,A[8]=(g*B-P*D)*I,this}transpose(){let A,B=this.elements;return A=B[1],B[1]=B[3],B[3]=A,A=B[2],B[2]=B[6],B[6]=A,A=B[5],B[5]=B[7],B[7]=A,this}getNormalMatrix(A){return this.setFromMatrix4(A).invert().transpose()}transposeIntoArray(A){let B=this.elements;return A[0]=B[0],A[1]=B[3],A[2]=B[6],A[3]=B[1],A[4]=B[4],A[5]=B[7],A[6]=B[2],A[7]=B[5],A[8]=B[8],this}setUvTransform(A,B,P,Q,D,g,E){let e=Math.cos(D),C=Math.sin(D);return this.set(P*e,P*C,-P*(e*g+C*E)+g+A,-Q*C,Q*e,-Q*(-C*g+e*E)+E+B,0,0,1),this}scale(A,B){return this.premultiply(Jo.makeScale(A,B)),this}rotate(A){return this.premultiply(Jo.makeRotation(-A)),this}translate(A,B){return this.premultiply(Jo.makeTranslation(A,B)),this}makeTranslation(A,B){return A.isVector2?this.set(1,0,A.x,0,1,A.y,0,0,1):this.set(1,0,A,0,1,B,0,0,1),this}makeRotation(A){let B=Math.cos(A),P=Math.sin(A);return this.set(B,-P,0,P,B,0,0,0,1),this}makeScale(A,B){return this.set(A,0,0,0,B,0,0,0,1),this}equals(A){let B=this.elements,P=A.elements;for(let Q=0;Q<9;Q++)if(B[Q]!==P[Q])return!1;return!0}fromArray(A,B=0){for(let P=0;P<9;P++)this.elements[P]=A[P+B];return this}toArray(A=[],B=0){let P=this.elements;return A[B]=P[0],A[B+1]=P[1],A[B+2]=P[2],A[B+3]=P[3],A[B+4]=P[4],A[B+5]=P[5],A[B+6]=P[6],A[B+7]=P[7],A[B+8]=P[8],A}clone(){return new this.constructor().fromArray(this.elements)}},Jo=new PB;function vn(w){for(let A=w.length-1;A>=0;--A)if(w[A]>=65535)return!0;return!1}var wr={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};function pD(w,A){return new wr[w](A)}function LD(w){return document.createElementNS("http://www.w3.org/1999/xhtml",w)}function Yn(){let w=LD("canvas");return w.style.display="block",w}var Ti={};function yD(w){w in Ti||(Ti[w]=!0,console.warn(w))}function hc(w,A,B){return new Promise(function(P,Q){function D(){switch(w.clientWaitSync(A,w.SYNC_FLUSH_COMMANDS_BIT,0)){case w.WAIT_FAILED:Q();break;case w.TIMEOUT_EXPIRED:setTimeout(D,B);break;default:P()}}setTimeout(D,B)})}var Ui=new PB().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),li=new PB().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Dr(){let w={enabled:!0,workingColorSpace:ww,spaces:{},convert:function(Q,D,g){return this.enabled===!1||D===g||!D||!g||(this.spaces[D].transfer===rB&&(Q.r=kQ(Q.r),Q.g=kQ(Q.g),Q.b=kQ(Q.b)),this.spaces[D].primaries!==this.spaces[g].primaries&&(Q.applyMatrix3(this.spaces[D].toXYZ),Q.applyMatrix3(this.spaces[g].fromXYZ)),this.spaces[g].transfer===rB&&(Q.r=vD(Q.r),Q.g=vD(Q.g),Q.b=vD(Q.b))),Q},workingToColorSpace:function(Q,D){return this.convert(Q,this.workingColorSpace,D)},colorSpaceToWorking:function(Q,D){return this.convert(Q,D,this.workingColorSpace)},getPrimaries:function(Q){return this.spaces[Q].primaries},getTransfer:function(Q){return Q===XP?SD:this.spaces[Q].transfer},getToneMappingMode:function(Q){return this.spaces[Q].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(Q,D=this.workingColorSpace){return Q.fromArray(this.spaces[D].luminanceCoefficients)},define:function(Q){Object.assign(this.spaces,Q)},_getMatrix:function(Q,D,g){return Q.copy(this.spaces[D].toXYZ).multiply(this.spaces[g].fromXYZ)},_getDrawingBufferColorSpace:function(Q){return this.spaces[Q].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(Q=this.workingColorSpace){return this.spaces[Q].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(Q,D){return yD("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),w.workingToColorSpace(Q,D)},toWorkingColorSpace:function(Q,D){return yD("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),w.colorSpaceToWorking(Q,D)}},A=[.64,.33,.3,.6,.15,.06],B=[.2126,.7152,.0722],P=[.3127,.329];return w.define({[ww]:{primaries:A,whitePoint:P,transfer:SD,toXYZ:Ui,fromXYZ:li,luminanceCoefficients:B,workingColorSpaceConfig:{unpackColorSpace:BP},outputColorSpaceConfig:{drawingBufferColorSpace:BP}},[BP]:{primaries:A,whitePoint:P,transfer:rB,toXYZ:Ui,fromXYZ:li,luminanceCoefficients:B,outputColorSpaceConfig:{drawingBufferColorSpace:BP}}}),w}var oB=Dr();function kQ(w){return w<.04045?w*.0773993808:Math.pow(w*.9478672986+.0521327014,2.4)}function vD(w){return w<.0031308?w*12.92:1.055*Math.pow(w,.41666)-.055}var iD,DE=class{static getDataURL(A,B="image/png"){if(/^data:/i.test(A.src)||typeof HTMLCanvasElement>"u")return A.src;let P;if(A instanceof HTMLCanvasElement)P=A;else{iD===void 0&&(iD=LD("canvas")),iD.width=A.width,iD.height=A.height;let Q=iD.getContext("2d");A instanceof ImageData?Q.putImageData(A,0,0):Q.drawImage(A,0,0,A.width,A.height),P=iD}return P.toDataURL(B)}static sRGBToLinear(A){if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap){let B=LD("canvas");B.width=A.width,B.height=A.height;let P=B.getContext("2d");P.drawImage(A,0,0,A.width,A.height);let Q=P.getImageData(0,0,A.width,A.height),D=Q.data;for(let g=0;g<D.length;g++)D[g]=kQ(D[g]/255)*255;return P.putImageData(Q,0,0),B}else if(A.data){let B=A.data.slice(0);for(let P=0;P<B.length;P++)B instanceof Uint8Array||B instanceof Uint8ClampedArray?B[P]=Math.floor(kQ(B[P]/255)*255):B[P]=kQ(B[P]);return{data:B,width:A.width,height:A.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),A}},gr=0,PQ=class{constructor(A=null){this.isSource=!0,Object.defineProperty(this,"id",{value:gr++}),this.uuid=zP(),this.data=A,this.dataReady=!0,this.version=0}getSize(A){let B=this.data;return typeof HTMLVideoElement<"u"&&B instanceof HTMLVideoElement?A.set(B.videoWidth,B.videoHeight,0):B instanceof VideoFrame?A.set(B.displayHeight,B.displayWidth,0):B!==null?A.set(B.width,B.height,B.depth||0):A.set(0,0,0),A}set needsUpdate(A){A===!0&&this.version++}toJSON(A){let B=A===void 0||typeof A=="string";if(!B&&A.images[this.uuid]!==void 0)return A.images[this.uuid];let P={uuid:this.uuid,url:""},Q=this.data;if(Q!==null){let D;if(Array.isArray(Q)){D=[];for(let g=0,E=Q.length;g<E;g++)Q[g].isDataTexture?D.push(Xo(Q[g].image)):D.push(Xo(Q[g]))}else D=Xo(Q);P.url=D}return B||(A.images[this.uuid]=P),P}};function Xo(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap?DE.getDataURL(w):w.data?{data:Array.from(w.data),width:w.width,height:w.height,type:w.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Er=0,Vo=new Y,xB=class w extends dP{constructor(A=w.DEFAULT_IMAGE,B=w.DEFAULT_MAPPING,P=IP,Q=IP,D=OB,g=GP,E=eP,e=JP,C=w.DEFAULT_ANISOTROPY,t=XP){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Er++}),this.uuid=zP(),this.name="",this.source=new PQ(A),this.mipmaps=[],this.mapping=B,this.channel=0,this.wrapS=P,this.wrapT=Q,this.magFilter=D,this.minFilter=g,this.anisotropy=C,this.format=E,this.internalFormat=null,this.type=e,this.offset=new HA(0,0),this.repeat=new HA(1,1),this.center=new HA(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new PB,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=t,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(A&&A.depth&&A.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Vo).x}get height(){return this.source.getSize(Vo).y}get depth(){return this.source.getSize(Vo).z}get image(){return this.source.data}set image(A=null){this.source.data=A}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(A,B){this.updateRanges.push({start:A,count:B})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(A){return this.name=A.name,this.source=A.source,this.mipmaps=A.mipmaps.slice(0),this.mapping=A.mapping,this.channel=A.channel,this.wrapS=A.wrapS,this.wrapT=A.wrapT,this.magFilter=A.magFilter,this.minFilter=A.minFilter,this.anisotropy=A.anisotropy,this.format=A.format,this.internalFormat=A.internalFormat,this.type=A.type,this.offset.copy(A.offset),this.repeat.copy(A.repeat),this.center.copy(A.center),this.rotation=A.rotation,this.matrixAutoUpdate=A.matrixAutoUpdate,this.matrix.copy(A.matrix),this.generateMipmaps=A.generateMipmaps,this.premultiplyAlpha=A.premultiplyAlpha,this.flipY=A.flipY,this.unpackAlignment=A.unpackAlignment,this.colorSpace=A.colorSpace,this.renderTarget=A.renderTarget,this.isRenderTargetTexture=A.isRenderTargetTexture,this.isArrayTexture=A.isArrayTexture,this.userData=JSON.parse(JSON.stringify(A.userData)),this.needsUpdate=!0,this}setValues(A){for(let B in A){let P=A[B];if(P===void 0){console.warn(`THREE.Texture.setValues(): parameter '${B}' has value of undefined.`);continue}let Q=this[B];if(Q===void 0){console.warn(`THREE.Texture.setValues(): property '${B}' does not exist.`);continue}Q&&P&&Q.isVector2&&P.isVector2||Q&&P&&Q.isVector3&&P.isVector3||Q&&P&&Q.isMatrix3&&P.isMatrix3?Q.copy(P):this[B]=P}}toJSON(A){let B=A===void 0||typeof A=="string";if(!B&&A.textures[this.uuid]!==void 0)return A.textures[this.uuid];let P={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(A).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(P.userData=this.userData),B||(A.textures[this.uuid]=P),P}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(A){if(this.mapping!==Ue)return A;if(A.applyMatrix3(this.matrix),A.x<0||A.x>1)switch(this.wrapS){case Qw:A.x=A.x-Math.floor(A.x);break;case IP:A.x=A.x<0?0:1;break;case YD:Math.abs(Math.floor(A.x)%2)===1?A.x=Math.ceil(A.x)-A.x:A.x=A.x-Math.floor(A.x);break}if(A.y<0||A.y>1)switch(this.wrapT){case Qw:A.y=A.y-Math.floor(A.y);break;case IP:A.y=A.y<0?0:1;break;case YD:Math.abs(Math.floor(A.y)%2)===1?A.y=Math.ceil(A.y)-A.y:A.y=A.y-Math.floor(A.y);break}return this.flipY&&(A.y=1-A.y),A}set needsUpdate(A){A===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(A){A===!0&&this.pmremVersion++}};xB.DEFAULT_IMAGE=null;xB.DEFAULT_MAPPING=Ue;xB.DEFAULT_ANISOTROPY=1;var nB=class w{constructor(A=0,B=0,P=0,Q=1){w.prototype.isVector4=!0,this.x=A,this.y=B,this.z=P,this.w=Q}get width(){return this.z}set width(A){this.z=A}get height(){return this.w}set height(A){this.w=A}set(A,B,P,Q){return this.x=A,this.y=B,this.z=P,this.w=Q,this}setScalar(A){return this.x=A,this.y=A,this.z=A,this.w=A,this}setX(A){return this.x=A,this}setY(A){return this.y=A,this}setZ(A){return this.z=A,this}setW(A){return this.w=A,this}setComponent(A,B){switch(A){case 0:this.x=B;break;case 1:this.y=B;break;case 2:this.z=B;break;case 3:this.w=B;break;default:throw new Error("index is out of range: "+A)}return this}getComponent(A){switch(A){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+A)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(A){return this.x=A.x,this.y=A.y,this.z=A.z,this.w=A.w!==void 0?A.w:1,this}add(A){return this.x+=A.x,this.y+=A.y,this.z+=A.z,this.w+=A.w,this}addScalar(A){return this.x+=A,this.y+=A,this.z+=A,this.w+=A,this}addVectors(A,B){return this.x=A.x+B.x,this.y=A.y+B.y,this.z=A.z+B.z,this.w=A.w+B.w,this}addScaledVector(A,B){return this.x+=A.x*B,this.y+=A.y*B,this.z+=A.z*B,this.w+=A.w*B,this}sub(A){return this.x-=A.x,this.y-=A.y,this.z-=A.z,this.w-=A.w,this}subScalar(A){return this.x-=A,this.y-=A,this.z-=A,this.w-=A,this}subVectors(A,B){return this.x=A.x-B.x,this.y=A.y-B.y,this.z=A.z-B.z,this.w=A.w-B.w,this}multiply(A){return this.x*=A.x,this.y*=A.y,this.z*=A.z,this.w*=A.w,this}multiplyScalar(A){return this.x*=A,this.y*=A,this.z*=A,this.w*=A,this}applyMatrix4(A){let B=this.x,P=this.y,Q=this.z,D=this.w,g=A.elements;return this.x=g[0]*B+g[4]*P+g[8]*Q+g[12]*D,this.y=g[1]*B+g[5]*P+g[9]*Q+g[13]*D,this.z=g[2]*B+g[6]*P+g[10]*Q+g[14]*D,this.w=g[3]*B+g[7]*P+g[11]*Q+g[15]*D,this}divide(A){return this.x/=A.x,this.y/=A.y,this.z/=A.z,this.w/=A.w,this}divideScalar(A){return this.multiplyScalar(1/A)}setAxisAngleFromQuaternion(A){this.w=2*Math.acos(A.w);let B=Math.sqrt(1-A.w*A.w);return B<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=A.x/B,this.y=A.y/B,this.z=A.z/B),this}setAxisAngleFromRotationMatrix(A){let B,P,Q,D,e=A.elements,C=e[0],t=e[4],o=e[8],s=e[1],n=e[5],i=e[9],I=e[2],h=e[6],c=e[10];if(Math.abs(t-s)<.01&&Math.abs(o-I)<.01&&Math.abs(i-h)<.01){if(Math.abs(t+s)<.1&&Math.abs(o+I)<.1&&Math.abs(i+h)<.1&&Math.abs(C+n+c-3)<.1)return this.set(1,0,0,0),this;B=Math.PI;let F=(C+1)/2,M=(n+1)/2,j=(c+1)/2,U=(t+s)/4,d=(o+I)/4,p=(i+h)/4;return F>M&&F>j?F<.01?(P=0,Q=.707106781,D=.707106781):(P=Math.sqrt(F),Q=U/P,D=d/P):M>j?M<.01?(P=.707106781,Q=0,D=.707106781):(Q=Math.sqrt(M),P=U/Q,D=p/Q):j<.01?(P=.707106781,Q=.707106781,D=0):(D=Math.sqrt(j),P=d/D,Q=p/D),this.set(P,Q,D,B),this}let r=Math.sqrt((h-i)*(h-i)+(o-I)*(o-I)+(s-t)*(s-t));return Math.abs(r)<.001&&(r=1),this.x=(h-i)/r,this.y=(o-I)/r,this.z=(s-t)/r,this.w=Math.acos((C+n+c-1)/2),this}setFromMatrixPosition(A){let B=A.elements;return this.x=B[12],this.y=B[13],this.z=B[14],this.w=B[15],this}min(A){return this.x=Math.min(this.x,A.x),this.y=Math.min(this.y,A.y),this.z=Math.min(this.z,A.z),this.w=Math.min(this.w,A.w),this}max(A){return this.x=Math.max(this.x,A.x),this.y=Math.max(this.y,A.y),this.z=Math.max(this.z,A.z),this.w=Math.max(this.w,A.w),this}clamp(A,B){return this.x=_A(this.x,A.x,B.x),this.y=_A(this.y,A.y,B.y),this.z=_A(this.z,A.z,B.z),this.w=_A(this.w,A.w,B.w),this}clampScalar(A,B){return this.x=_A(this.x,A,B),this.y=_A(this.y,A,B),this.z=_A(this.z,A,B),this.w=_A(this.w,A,B),this}clampLength(A,B){let P=this.length();return this.divideScalar(P||1).multiplyScalar(_A(P,A,B))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(A){return this.x*A.x+this.y*A.y+this.z*A.z+this.w*A.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(A){return this.normalize().multiplyScalar(A)}lerp(A,B){return this.x+=(A.x-this.x)*B,this.y+=(A.y-this.y)*B,this.z+=(A.z-this.z)*B,this.w+=(A.w-this.w)*B,this}lerpVectors(A,B,P){return this.x=A.x+(B.x-A.x)*P,this.y=A.y+(B.y-A.y)*P,this.z=A.z+(B.z-A.z)*P,this.w=A.w+(B.w-A.w)*P,this}equals(A){return A.x===this.x&&A.y===this.y&&A.z===this.z&&A.w===this.w}fromArray(A,B=0){return this.x=A[B],this.y=A[B+1],this.z=A[B+2],this.w=A[B+3],this}toArray(A=[],B=0){return A[B]=this.x,A[B+1]=this.y,A[B+2]=this.z,A[B+3]=this.w,A}fromBufferAttribute(A,B){return this.x=A.getX(B),this.y=A.getY(B),this.z=A.getZ(B),this.w=A.getW(B),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},WD=class extends dP{constructor(A=1,B=1,P={}){super(),P=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:OB,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},P),this.isRenderTarget=!0,this.width=A,this.height=B,this.depth=P.depth,this.scissor=new nB(0,0,A,B),this.scissorTest=!1,this.viewport=new nB(0,0,A,B);let Q={width:A,height:B,depth:P.depth},D=new xB(Q);this.textures=[];let g=P.count;for(let E=0;E<g;E++)this.textures[E]=D.clone(),this.textures[E].isRenderTargetTexture=!0,this.textures[E].renderTarget=this;this._setTextureOptions(P),this.depthBuffer=P.depthBuffer,this.stencilBuffer=P.stencilBuffer,this.resolveDepthBuffer=P.resolveDepthBuffer,this.resolveStencilBuffer=P.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=P.depthTexture,this.samples=P.samples,this.multiview=P.multiview}_setTextureOptions(A={}){let B={minFilter:OB,generateMipmaps:!1,flipY:!1,internalFormat:null};A.mapping!==void 0&&(B.mapping=A.mapping),A.wrapS!==void 0&&(B.wrapS=A.wrapS),A.wrapT!==void 0&&(B.wrapT=A.wrapT),A.wrapR!==void 0&&(B.wrapR=A.wrapR),A.magFilter!==void 0&&(B.magFilter=A.magFilter),A.minFilter!==void 0&&(B.minFilter=A.minFilter),A.format!==void 0&&(B.format=A.format),A.type!==void 0&&(B.type=A.type),A.anisotropy!==void 0&&(B.anisotropy=A.anisotropy),A.colorSpace!==void 0&&(B.colorSpace=A.colorSpace),A.flipY!==void 0&&(B.flipY=A.flipY),A.generateMipmaps!==void 0&&(B.generateMipmaps=A.generateMipmaps),A.internalFormat!==void 0&&(B.internalFormat=A.internalFormat);for(let P=0;P<this.textures.length;P++)this.textures[P].setValues(B)}get texture(){return this.textures[0]}set texture(A){this.textures[0]=A}set depthTexture(A){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),A!==null&&(A.renderTarget=this),this._depthTexture=A}get depthTexture(){return this._depthTexture}setSize(A,B,P=1){if(this.width!==A||this.height!==B||this.depth!==P){this.width=A,this.height=B,this.depth=P;for(let Q=0,D=this.textures.length;Q<D;Q++)this.textures[Q].image.width=A,this.textures[Q].image.height=B,this.textures[Q].image.depth=P,this.textures[Q].isArrayTexture=this.textures[Q].image.depth>1;this.dispose()}this.viewport.set(0,0,A,B),this.scissor.set(0,0,A,B)}clone(){return new this.constructor().copy(this)}copy(A){this.width=A.width,this.height=A.height,this.depth=A.depth,this.scissor.copy(A.scissor),this.scissorTest=A.scissorTest,this.viewport.copy(A.viewport),this.textures.length=0;for(let B=0,P=A.textures.length;B<P;B++){this.textures[B]=A.textures[B].clone(),this.textures[B].isRenderTargetTexture=!0,this.textures[B].renderTarget=this;let Q=Object.assign({},A.textures[B].image);this.textures[B].source=new PQ(Q)}return this.depthBuffer=A.depthBuffer,this.stencilBuffer=A.stencilBuffer,this.resolveDepthBuffer=A.resolveDepthBuffer,this.resolveStencilBuffer=A.resolveStencilBuffer,A.depthTexture!==null&&(this.depthTexture=A.depthTexture.clone()),this.samples=A.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},pP=class extends WD{constructor(A=1,B=1,P={}){super(A,B,P),this.isWebGLRenderTarget=!0}},Gw=class extends xB{constructor(A=null,B=1,P=1,Q=1){super(null),this.isDataArrayTexture=!0,this.image={data:A,width:B,height:P,depth:Q},this.magFilter=$B,this.minFilter=$B,this.wrapR=IP,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(A){this.layerUpdates.add(A)}clearLayerUpdates(){this.layerUpdates.clear()}},Ct=class extends pP{constructor(A=1,B=1,P=1,Q={}){super(A,B,Q),this.isWebGLArrayRenderTarget=!0,this.depth=P,this.texture=new Gw(null,A,B,P),this._setTextureOptions(Q),this.texture.isRenderTargetTexture=!0}},Nw=class extends xB{constructor(A=null,B=1,P=1,Q=1){super(null),this.isData3DTexture=!0,this.image={data:A,width:B,height:P,depth:Q},this.magFilter=$B,this.minFilter=$B,this.wrapR=IP,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},tt=class extends pP{constructor(A=1,B=1,P=1,Q={}){super(A,B,Q),this.isWebGL3DRenderTarget=!0,this.depth=P,this.texture=new Nw(null,A,B,P),this._setTextureOptions(Q),this.texture.isRenderTargetTexture=!0}},WB=class{constructor(A=new Y(1/0,1/0,1/0),B=new Y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=A,this.max=B}set(A,B){return this.min.copy(A),this.max.copy(B),this}setFromArray(A){this.makeEmpty();for(let B=0,P=A.length;B<P;B+=3)this.expandByPoint(qP.fromArray(A,B));return this}setFromBufferAttribute(A){this.makeEmpty();for(let B=0,P=A.count;B<P;B++)this.expandByPoint(qP.fromBufferAttribute(A,B));return this}setFromPoints(A){this.makeEmpty();for(let B=0,P=A.length;B<P;B++)this.expandByPoint(A[B]);return this}setFromCenterAndSize(A,B){let P=qP.copy(B).multiplyScalar(.5);return this.min.copy(A).sub(P),this.max.copy(A).add(P),this}setFromObject(A,B=!1){return this.makeEmpty(),this.expandByObject(A,B)}clone(){return new this.constructor().copy(this)}copy(A){return this.min.copy(A.min),this.max.copy(A.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(A){return this.isEmpty()?A.set(0,0,0):A.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(A){return this.isEmpty()?A.set(0,0,0):A.subVectors(this.max,this.min)}expandByPoint(A){return this.min.min(A),this.max.max(A),this}expandByVector(A){return this.min.sub(A),this.max.add(A),this}expandByScalar(A){return this.min.addScalar(-A),this.max.addScalar(A),this}expandByObject(A,B=!1){A.updateWorldMatrix(!1,!1);let P=A.geometry;if(P!==void 0){let D=P.getAttribute("position");if(B===!0&&D!==void 0&&A.isInstancedMesh!==!0)for(let g=0,E=D.count;g<E;g++)A.isMesh===!0?A.getVertexPosition(g,qP):qP.fromBufferAttribute(D,g),qP.applyMatrix4(A.matrixWorld),this.expandByPoint(qP);else A.boundingBox!==void 0?(A.boundingBox===null&&A.computeBoundingBox(),FC.copy(A.boundingBox)):(P.boundingBox===null&&P.computeBoundingBox(),FC.copy(P.boundingBox)),FC.applyMatrix4(A.matrixWorld),this.union(FC)}let Q=A.children;for(let D=0,g=Q.length;D<g;D++)this.expandByObject(Q[D],B);return this}containsPoint(A){return A.x>=this.min.x&&A.x<=this.max.x&&A.y>=this.min.y&&A.y<=this.max.y&&A.z>=this.min.z&&A.z<=this.max.z}containsBox(A){return this.min.x<=A.min.x&&A.max.x<=this.max.x&&this.min.y<=A.min.y&&A.max.y<=this.max.y&&this.min.z<=A.min.z&&A.max.z<=this.max.z}getParameter(A,B){return B.set((A.x-this.min.x)/(this.max.x-this.min.x),(A.y-this.min.y)/(this.max.y-this.min.y),(A.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(A){return A.max.x>=this.min.x&&A.min.x<=this.max.x&&A.max.y>=this.min.y&&A.min.y<=this.max.y&&A.max.z>=this.min.z&&A.min.z<=this.max.z}intersectsSphere(A){return this.clampPoint(A.center,qP),qP.distanceToSquared(A.center)<=A.radius*A.radius}intersectsPlane(A){let B,P;return A.normal.x>0?(B=A.normal.x*this.min.x,P=A.normal.x*this.max.x):(B=A.normal.x*this.max.x,P=A.normal.x*this.min.x),A.normal.y>0?(B+=A.normal.y*this.min.y,P+=A.normal.y*this.max.y):(B+=A.normal.y*this.max.y,P+=A.normal.y*this.min.y),A.normal.z>0?(B+=A.normal.z*this.min.z,P+=A.normal.z*this.max.z):(B+=A.normal.z*this.max.z,P+=A.normal.z*this.min.z),B<=-A.constant&&P>=-A.constant}intersectsTriangle(A){if(this.isEmpty())return!1;this.getCenter(Ng),MC.subVectors(this.max,Ng),cD.subVectors(A.a,Ng),hD.subVectors(A.b,Ng),ID.subVectors(A.c,Ng),bQ.subVectors(hD,cD),KQ.subVectors(ID,hD),Mw.subVectors(cD,ID);let B=[0,-bQ.z,bQ.y,0,-KQ.z,KQ.y,0,-Mw.z,Mw.y,bQ.z,0,-bQ.x,KQ.z,0,-KQ.x,Mw.z,0,-Mw.x,-bQ.y,bQ.x,0,-KQ.y,KQ.x,0,-Mw.y,Mw.x,0];return!Zo(B,cD,hD,ID,MC)||(B=[1,0,0,0,1,0,0,0,1],!Zo(B,cD,hD,ID,MC))?!1:(aC.crossVectors(bQ,KQ),B=[aC.x,aC.y,aC.z],Zo(B,cD,hD,ID,MC))}clampPoint(A,B){return B.copy(A).clamp(this.min,this.max)}distanceToPoint(A){return this.clampPoint(A,qP).distanceTo(A)}getBoundingSphere(A){return this.isEmpty()?A.makeEmpty():(this.getCenter(A.center),A.radius=this.getSize(qP).length()*.5),A}intersect(A){return this.min.max(A.min),this.max.min(A.max),this.isEmpty()&&this.makeEmpty(),this}union(A){return this.min.min(A.min),this.max.max(A.max),this}applyMatrix4(A){return this.isEmpty()?this:(TQ[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(A),TQ[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(A),TQ[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(A),TQ[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(A),TQ[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(A),TQ[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(A),TQ[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(A),TQ[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(A),this.setFromPoints(TQ),this)}translate(A){return this.min.add(A),this.max.add(A),this}equals(A){return A.min.equals(this.min)&&A.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(A){return this.min.fromArray(A.min),this.max.fromArray(A.max),this}},TQ=[new Y,new Y,new Y,new Y,new Y,new Y,new Y,new Y],qP=new Y,FC=new WB,cD=new Y,hD=new Y,ID=new Y,bQ=new Y,KQ=new Y,Mw=new Y,Ng=new Y,MC=new Y,aC=new Y,aw=new Y;function Zo(w,A,B,P,Q){for(let D=0,g=w.length-3;D<=g;D+=3){aw.fromArray(w,D);let E=Q.x*Math.abs(aw.x)+Q.y*Math.abs(aw.y)+Q.z*Math.abs(aw.z),e=A.dot(aw),C=B.dot(aw),t=P.dot(aw);if(Math.max(-Math.max(e,C,t),Math.min(e,C,t))>E)return!1}return!0}var er=new WB,Sg=new Y,qo=new Y,LB=class{constructor(A=new Y,B=-1){this.isSphere=!0,this.center=A,this.radius=B}set(A,B){return this.center.copy(A),this.radius=B,this}setFromPoints(A,B){let P=this.center;B!==void 0?P.copy(B):er.setFromPoints(A).getCenter(P);let Q=0;for(let D=0,g=A.length;D<g;D++)Q=Math.max(Q,P.distanceToSquared(A[D]));return this.radius=Math.sqrt(Q),this}copy(A){return this.center.copy(A.center),this.radius=A.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(A){return A.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(A){return A.distanceTo(this.center)-this.radius}intersectsSphere(A){let B=this.radius+A.radius;return A.center.distanceToSquared(this.center)<=B*B}intersectsBox(A){return A.intersectsSphere(this)}intersectsPlane(A){return Math.abs(A.distanceToPoint(this.center))<=this.radius}clampPoint(A,B){let P=this.center.distanceToSquared(A);return B.copy(A),P>this.radius*this.radius&&(B.sub(this.center).normalize(),B.multiplyScalar(this.radius).add(this.center)),B}getBoundingBox(A){return this.isEmpty()?(A.makeEmpty(),A):(A.set(this.center,this.center),A.expandByScalar(this.radius),A)}applyMatrix4(A){return this.center.applyMatrix4(A),this.radius=this.radius*A.getMaxScaleOnAxis(),this}translate(A){return this.center.add(A),this}expandByPoint(A){if(this.isEmpty())return this.center.copy(A),this.radius=0,this;Sg.subVectors(A,this.center);let B=Sg.lengthSq();if(B>this.radius*this.radius){let P=Math.sqrt(B),Q=(P-this.radius)*.5;this.center.addScaledVector(Sg,Q/P),this.radius+=Q}return this}union(A){return A.isEmpty()?this:this.isEmpty()?(this.copy(A),this):(this.center.equals(A.center)===!0?this.radius=Math.max(this.radius,A.radius):(qo.subVectors(A.center,this.center).setLength(A.radius),this.expandByPoint(Sg.copy(A.center).add(qo)),this.expandByPoint(Sg.copy(A.center).sub(qo))),this)}equals(A){return A.center.equals(this.center)&&A.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(A){return this.radius=A.radius,this.center.fromArray(A.center),this}},UQ=new Y,_o=new Y,fC=new Y,JQ=new Y,$o=new Y,HC=new Y,As=new Y,pQ=class{constructor(A=new Y,B=new Y(0,0,-1)){this.origin=A,this.direction=B}set(A,B){return this.origin.copy(A),this.direction.copy(B),this}copy(A){return this.origin.copy(A.origin),this.direction.copy(A.direction),this}at(A,B){return B.copy(this.origin).addScaledVector(this.direction,A)}lookAt(A){return this.direction.copy(A).sub(this.origin).normalize(),this}recast(A){return this.origin.copy(this.at(A,UQ)),this}closestPointToPoint(A,B){B.subVectors(A,this.origin);let P=B.dot(this.direction);return P<0?B.copy(this.origin):B.copy(this.origin).addScaledVector(this.direction,P)}distanceToPoint(A){return Math.sqrt(this.distanceSqToPoint(A))}distanceSqToPoint(A){let B=UQ.subVectors(A,this.origin).dot(this.direction);return B<0?this.origin.distanceToSquared(A):(UQ.copy(this.origin).addScaledVector(this.direction,B),UQ.distanceToSquared(A))}distanceSqToSegment(A,B,P,Q){_o.copy(A).add(B).multiplyScalar(.5),fC.copy(B).sub(A).normalize(),JQ.copy(this.origin).sub(_o);let D=A.distanceTo(B)*.5,g=-this.direction.dot(fC),E=JQ.dot(this.direction),e=-JQ.dot(fC),C=JQ.lengthSq(),t=Math.abs(1-g*g),o,s,n,i;if(t>0)if(o=g*e-E,s=g*E-e,i=D*t,o>=0)if(s>=-i)if(s<=i){let I=1/t;o*=I,s*=I,n=o*(o+g*s+2*E)+s*(g*o+s+2*e)+C}else s=D,o=Math.max(0,-(g*s+E)),n=-o*o+s*(s+2*e)+C;else s=-D,o=Math.max(0,-(g*s+E)),n=-o*o+s*(s+2*e)+C;else s<=-i?(o=Math.max(0,-(-g*D+E)),s=o>0?-D:Math.min(Math.max(-D,-e),D),n=-o*o+s*(s+2*e)+C):s<=i?(o=0,s=Math.min(Math.max(-D,-e),D),n=s*(s+2*e)+C):(o=Math.max(0,-(g*D+E)),s=o>0?D:Math.min(Math.max(-D,-e),D),n=-o*o+s*(s+2*e)+C);else s=g>0?-D:D,o=Math.max(0,-(g*s+E)),n=-o*o+s*(s+2*e)+C;return P&&P.copy(this.origin).addScaledVector(this.direction,o),Q&&Q.copy(_o).addScaledVector(fC,s),n}intersectSphere(A,B){UQ.subVectors(A.center,this.origin);let P=UQ.dot(this.direction),Q=UQ.dot(UQ)-P*P,D=A.radius*A.radius;if(Q>D)return null;let g=Math.sqrt(D-Q),E=P-g,e=P+g;return e<0?null:E<0?this.at(e,B):this.at(E,B)}intersectsSphere(A){return A.radius<0?!1:this.distanceSqToPoint(A.center)<=A.radius*A.radius}distanceToPlane(A){let B=A.normal.dot(this.direction);if(B===0)return A.distanceToPoint(this.origin)===0?0:null;let P=-(this.origin.dot(A.normal)+A.constant)/B;return P>=0?P:null}intersectPlane(A,B){let P=this.distanceToPlane(A);return P===null?null:this.at(P,B)}intersectsPlane(A){let B=A.distanceToPoint(this.origin);return B===0||A.normal.dot(this.direction)*B<0}intersectBox(A,B){let P,Q,D,g,E,e,C=1/this.direction.x,t=1/this.direction.y,o=1/this.direction.z,s=this.origin;return C>=0?(P=(A.min.x-s.x)*C,Q=(A.max.x-s.x)*C):(P=(A.max.x-s.x)*C,Q=(A.min.x-s.x)*C),t>=0?(D=(A.min.y-s.y)*t,g=(A.max.y-s.y)*t):(D=(A.max.y-s.y)*t,g=(A.min.y-s.y)*t),P>g||D>Q||((D>P||isNaN(P))&&(P=D),(g<Q||isNaN(Q))&&(Q=g),o>=0?(E=(A.min.z-s.z)*o,e=(A.max.z-s.z)*o):(E=(A.max.z-s.z)*o,e=(A.min.z-s.z)*o),P>e||E>Q)||((E>P||P!==P)&&(P=E),(e<Q||Q!==Q)&&(Q=e),Q<0)?null:this.at(P>=0?P:Q,B)}intersectsBox(A){return this.intersectBox(A,UQ)!==null}intersectTriangle(A,B,P,Q,D){$o.subVectors(B,A),HC.subVectors(P,A),As.crossVectors($o,HC);let g=this.direction.dot(As),E;if(g>0){if(Q)return null;E=1}else if(g<0)E=-1,g=-g;else return null;JQ.subVectors(this.origin,A);let e=E*this.direction.dot(HC.crossVectors(JQ,HC));if(e<0)return null;let C=E*this.direction.dot($o.cross(JQ));if(C<0||e+C>g)return null;let t=-E*JQ.dot(As);return t<0?null:this.at(t/g,D)}applyMatrix4(A){return this.origin.applyMatrix4(A),this.direction.transformDirection(A),this}equals(A){return A.origin.equals(this.origin)&&A.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ZA=class w{constructor(A,B,P,Q,D,g,E,e,C,t,o,s,n,i,I,h){w.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],A!==void 0&&this.set(A,B,P,Q,D,g,E,e,C,t,o,s,n,i,I,h)}set(A,B,P,Q,D,g,E,e,C,t,o,s,n,i,I,h){let c=this.elements;return c[0]=A,c[4]=B,c[8]=P,c[12]=Q,c[1]=D,c[5]=g,c[9]=E,c[13]=e,c[2]=C,c[6]=t,c[10]=o,c[14]=s,c[3]=n,c[7]=i,c[11]=I,c[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new w().fromArray(this.elements)}copy(A){let B=this.elements,P=A.elements;return B[0]=P[0],B[1]=P[1],B[2]=P[2],B[3]=P[3],B[4]=P[4],B[5]=P[5],B[6]=P[6],B[7]=P[7],B[8]=P[8],B[9]=P[9],B[10]=P[10],B[11]=P[11],B[12]=P[12],B[13]=P[13],B[14]=P[14],B[15]=P[15],this}copyPosition(A){let B=this.elements,P=A.elements;return B[12]=P[12],B[13]=P[13],B[14]=P[14],this}setFromMatrix3(A){let B=A.elements;return this.set(B[0],B[3],B[6],0,B[1],B[4],B[7],0,B[2],B[5],B[8],0,0,0,0,1),this}extractBasis(A,B,P){return A.setFromMatrixColumn(this,0),B.setFromMatrixColumn(this,1),P.setFromMatrixColumn(this,2),this}makeBasis(A,B,P){return this.set(A.x,B.x,P.x,0,A.y,B.y,P.y,0,A.z,B.z,P.z,0,0,0,0,1),this}extractRotation(A){let B=this.elements,P=A.elements,Q=1/rD.setFromMatrixColumn(A,0).length(),D=1/rD.setFromMatrixColumn(A,1).length(),g=1/rD.setFromMatrixColumn(A,2).length();return B[0]=P[0]*Q,B[1]=P[1]*Q,B[2]=P[2]*Q,B[3]=0,B[4]=P[4]*D,B[5]=P[5]*D,B[6]=P[6]*D,B[7]=0,B[8]=P[8]*g,B[9]=P[9]*g,B[10]=P[10]*g,B[11]=0,B[12]=0,B[13]=0,B[14]=0,B[15]=1,this}makeRotationFromEuler(A){let B=this.elements,P=A.x,Q=A.y,D=A.z,g=Math.cos(P),E=Math.sin(P),e=Math.cos(Q),C=Math.sin(Q),t=Math.cos(D),o=Math.sin(D);if(A.order==="XYZ"){let s=g*t,n=g*o,i=E*t,I=E*o;B[0]=e*t,B[4]=-e*o,B[8]=C,B[1]=n+i*C,B[5]=s-I*C,B[9]=-E*e,B[2]=I-s*C,B[6]=i+n*C,B[10]=g*e}else if(A.order==="YXZ"){let s=e*t,n=e*o,i=C*t,I=C*o;B[0]=s+I*E,B[4]=i*E-n,B[8]=g*C,B[1]=g*o,B[5]=g*t,B[9]=-E,B[2]=n*E-i,B[6]=I+s*E,B[10]=g*e}else if(A.order==="ZXY"){let s=e*t,n=e*o,i=C*t,I=C*o;B[0]=s-I*E,B[4]=-g*o,B[8]=i+n*E,B[1]=n+i*E,B[5]=g*t,B[9]=I-s*E,B[2]=-g*C,B[6]=E,B[10]=g*e}else if(A.order==="ZYX"){let s=g*t,n=g*o,i=E*t,I=E*o;B[0]=e*t,B[4]=i*C-n,B[8]=s*C+I,B[1]=e*o,B[5]=I*C+s,B[9]=n*C-i,B[2]=-C,B[6]=E*e,B[10]=g*e}else if(A.order==="YZX"){let s=g*e,n=g*C,i=E*e,I=E*C;B[0]=e*t,B[4]=I-s*o,B[8]=i*o+n,B[1]=o,B[5]=g*t,B[9]=-E*t,B[2]=-C*t,B[6]=n*o+i,B[10]=s-I*o}else if(A.order==="XZY"){let s=g*e,n=g*C,i=E*e,I=E*C;B[0]=e*t,B[4]=-o,B[8]=C*t,B[1]=s*o+I,B[5]=g*t,B[9]=n*o-i,B[2]=i*o-n,B[6]=E*t,B[10]=I*o+s}return B[3]=0,B[7]=0,B[11]=0,B[12]=0,B[13]=0,B[14]=0,B[15]=1,this}makeRotationFromQuaternion(A){return this.compose(Cr,A,tr)}lookAt(A,B,P){let Q=this.elements;return uP.subVectors(A,B),uP.lengthSq()===0&&(uP.z=1),uP.normalize(),XQ.crossVectors(P,uP),XQ.lengthSq()===0&&(Math.abs(P.z)===1?uP.x+=1e-4:uP.z+=1e-4,uP.normalize(),XQ.crossVectors(P,uP)),XQ.normalize(),TC.crossVectors(uP,XQ),Q[0]=XQ.x,Q[4]=TC.x,Q[8]=uP.x,Q[1]=XQ.y,Q[5]=TC.y,Q[9]=uP.y,Q[2]=XQ.z,Q[6]=TC.z,Q[10]=uP.z,this}multiply(A){return this.multiplyMatrices(this,A)}premultiply(A){return this.multiplyMatrices(A,this)}multiplyMatrices(A,B){let P=A.elements,Q=B.elements,D=this.elements,g=P[0],E=P[4],e=P[8],C=P[12],t=P[1],o=P[5],s=P[9],n=P[13],i=P[2],I=P[6],h=P[10],c=P[14],r=P[3],F=P[7],M=P[11],j=P[15],U=Q[0],d=Q[4],p=Q[8],f=Q[12],a=Q[1],k=Q[5],O=Q[9],V=Q[13],Z=Q[2],PA=Q[6],T=Q[10],N=Q[14],G=Q[3],l=Q[7],m=Q[11],BA=Q[15];return D[0]=g*U+E*a+e*Z+C*G,D[4]=g*d+E*k+e*PA+C*l,D[8]=g*p+E*O+e*T+C*m,D[12]=g*f+E*V+e*N+C*BA,D[1]=t*U+o*a+s*Z+n*G,D[5]=t*d+o*k+s*PA+n*l,D[9]=t*p+o*O+s*T+n*m,D[13]=t*f+o*V+s*N+n*BA,D[2]=i*U+I*a+h*Z+c*G,D[6]=i*d+I*k+h*PA+c*l,D[10]=i*p+I*O+h*T+c*m,D[14]=i*f+I*V+h*N+c*BA,D[3]=r*U+F*a+M*Z+j*G,D[7]=r*d+F*k+M*PA+j*l,D[11]=r*p+F*O+M*T+j*m,D[15]=r*f+F*V+M*N+j*BA,this}multiplyScalar(A){let B=this.elements;return B[0]*=A,B[4]*=A,B[8]*=A,B[12]*=A,B[1]*=A,B[5]*=A,B[9]*=A,B[13]*=A,B[2]*=A,B[6]*=A,B[10]*=A,B[14]*=A,B[3]*=A,B[7]*=A,B[11]*=A,B[15]*=A,this}determinant(){let A=this.elements,B=A[0],P=A[4],Q=A[8],D=A[12],g=A[1],E=A[5],e=A[9],C=A[13],t=A[2],o=A[6],s=A[10],n=A[14],i=A[3],I=A[7],h=A[11],c=A[15];return i*(+D*e*o-Q*C*o-D*E*s+P*C*s+Q*E*n-P*e*n)+I*(+B*e*n-B*C*s+D*g*s-Q*g*n+Q*C*t-D*e*t)+h*(+B*C*o-B*E*n-D*g*o+P*g*n+D*E*t-P*C*t)+c*(-Q*E*t-B*e*o+B*E*s+Q*g*o-P*g*s+P*e*t)}transpose(){let A=this.elements,B;return B=A[1],A[1]=A[4],A[4]=B,B=A[2],A[2]=A[8],A[8]=B,B=A[6],A[6]=A[9],A[9]=B,B=A[3],A[3]=A[12],A[12]=B,B=A[7],A[7]=A[13],A[13]=B,B=A[11],A[11]=A[14],A[14]=B,this}setPosition(A,B,P){let Q=this.elements;return A.isVector3?(Q[12]=A.x,Q[13]=A.y,Q[14]=A.z):(Q[12]=A,Q[13]=B,Q[14]=P),this}invert(){let A=this.elements,B=A[0],P=A[1],Q=A[2],D=A[3],g=A[4],E=A[5],e=A[6],C=A[7],t=A[8],o=A[9],s=A[10],n=A[11],i=A[12],I=A[13],h=A[14],c=A[15],r=o*h*C-I*s*C+I*e*n-E*h*n-o*e*c+E*s*c,F=i*s*C-t*h*C-i*e*n+g*h*n+t*e*c-g*s*c,M=t*I*C-i*o*C+i*E*n-g*I*n-t*E*c+g*o*c,j=i*o*e-t*I*e-i*E*s+g*I*s+t*E*h-g*o*h,U=B*r+P*F+Q*M+D*j;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let d=1/U;return A[0]=r*d,A[1]=(I*s*D-o*h*D-I*Q*n+P*h*n+o*Q*c-P*s*c)*d,A[2]=(E*h*D-I*e*D+I*Q*C-P*h*C-E*Q*c+P*e*c)*d,A[3]=(o*e*D-E*s*D-o*Q*C+P*s*C+E*Q*n-P*e*n)*d,A[4]=F*d,A[5]=(t*h*D-i*s*D+i*Q*n-B*h*n-t*Q*c+B*s*c)*d,A[6]=(i*e*D-g*h*D-i*Q*C+B*h*C+g*Q*c-B*e*c)*d,A[7]=(g*s*D-t*e*D+t*Q*C-B*s*C-g*Q*n+B*e*n)*d,A[8]=M*d,A[9]=(i*o*D-t*I*D-i*P*n+B*I*n+t*P*c-B*o*c)*d,A[10]=(g*I*D-i*E*D+i*P*C-B*I*C-g*P*c+B*E*c)*d,A[11]=(t*E*D-g*o*D-t*P*C+B*o*C+g*P*n-B*E*n)*d,A[12]=j*d,A[13]=(t*I*Q-i*o*Q+i*P*s-B*I*s-t*P*h+B*o*h)*d,A[14]=(i*E*Q-g*I*Q-i*P*e+B*I*e+g*P*h-B*E*h)*d,A[15]=(g*o*Q-t*E*Q+t*P*e-B*o*e-g*P*s+B*E*s)*d,this}scale(A){let B=this.elements,P=A.x,Q=A.y,D=A.z;return B[0]*=P,B[4]*=Q,B[8]*=D,B[1]*=P,B[5]*=Q,B[9]*=D,B[2]*=P,B[6]*=Q,B[10]*=D,B[3]*=P,B[7]*=Q,B[11]*=D,this}getMaxScaleOnAxis(){let A=this.elements,B=A[0]*A[0]+A[1]*A[1]+A[2]*A[2],P=A[4]*A[4]+A[5]*A[5]+A[6]*A[6],Q=A[8]*A[8]+A[9]*A[9]+A[10]*A[10];return Math.sqrt(Math.max(B,P,Q))}makeTranslation(A,B,P){return A.isVector3?this.set(1,0,0,A.x,0,1,0,A.y,0,0,1,A.z,0,0,0,1):this.set(1,0,0,A,0,1,0,B,0,0,1,P,0,0,0,1),this}makeRotationX(A){let B=Math.cos(A),P=Math.sin(A);return this.set(1,0,0,0,0,B,-P,0,0,P,B,0,0,0,0,1),this}makeRotationY(A){let B=Math.cos(A),P=Math.sin(A);return this.set(B,0,P,0,0,1,0,0,-P,0,B,0,0,0,0,1),this}makeRotationZ(A){let B=Math.cos(A),P=Math.sin(A);return this.set(B,-P,0,0,P,B,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(A,B){let P=Math.cos(B),Q=Math.sin(B),D=1-P,g=A.x,E=A.y,e=A.z,C=D*g,t=D*E;return this.set(C*g+P,C*E-Q*e,C*e+Q*E,0,C*E+Q*e,t*E+P,t*e-Q*g,0,C*e-Q*E,t*e+Q*g,D*e*e+P,0,0,0,0,1),this}makeScale(A,B,P){return this.set(A,0,0,0,0,B,0,0,0,0,P,0,0,0,0,1),this}makeShear(A,B,P,Q,D,g){return this.set(1,P,D,0,A,1,g,0,B,Q,1,0,0,0,0,1),this}compose(A,B,P){let Q=this.elements,D=B._x,g=B._y,E=B._z,e=B._w,C=D+D,t=g+g,o=E+E,s=D*C,n=D*t,i=D*o,I=g*t,h=g*o,c=E*o,r=e*C,F=e*t,M=e*o,j=P.x,U=P.y,d=P.z;return Q[0]=(1-(I+c))*j,Q[1]=(n+M)*j,Q[2]=(i-F)*j,Q[3]=0,Q[4]=(n-M)*U,Q[5]=(1-(s+c))*U,Q[6]=(h+r)*U,Q[7]=0,Q[8]=(i+F)*d,Q[9]=(h-r)*d,Q[10]=(1-(s+I))*d,Q[11]=0,Q[12]=A.x,Q[13]=A.y,Q[14]=A.z,Q[15]=1,this}decompose(A,B,P){let Q=this.elements,D=rD.set(Q[0],Q[1],Q[2]).length(),g=rD.set(Q[4],Q[5],Q[6]).length(),E=rD.set(Q[8],Q[9],Q[10]).length();this.determinant()<0&&(D=-D),A.x=Q[12],A.y=Q[13],A.z=Q[14],_P.copy(this);let C=1/D,t=1/g,o=1/E;return _P.elements[0]*=C,_P.elements[1]*=C,_P.elements[2]*=C,_P.elements[4]*=t,_P.elements[5]*=t,_P.elements[6]*=t,_P.elements[8]*=o,_P.elements[9]*=o,_P.elements[10]*=o,B.setFromRotationMatrix(_P),P.x=D,P.y=g,P.z=E,this}makePerspective(A,B,P,Q,D,g,E=HP,e=!1){let C=this.elements,t=2*D/(B-A),o=2*D/(P-Q),s=(B+A)/(B-A),n=(P+Q)/(P-Q),i,I;if(e)i=D/(g-D),I=g*D/(g-D);else if(E===HP)i=-(g+D)/(g-D),I=-2*g*D/(g-D);else if(E===vw)i=-g/(g-D),I=-g*D/(g-D);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+E);return C[0]=t,C[4]=0,C[8]=s,C[12]=0,C[1]=0,C[5]=o,C[9]=n,C[13]=0,C[2]=0,C[6]=0,C[10]=i,C[14]=I,C[3]=0,C[7]=0,C[11]=-1,C[15]=0,this}makeOrthographic(A,B,P,Q,D,g,E=HP,e=!1){let C=this.elements,t=2/(B-A),o=2/(P-Q),s=-(B+A)/(B-A),n=-(P+Q)/(P-Q),i,I;if(e)i=1/(g-D),I=g/(g-D);else if(E===HP)i=-2/(g-D),I=-(g+D)/(g-D);else if(E===vw)i=-1/(g-D),I=-D/(g-D);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+E);return C[0]=t,C[4]=0,C[8]=0,C[12]=s,C[1]=0,C[5]=o,C[9]=0,C[13]=n,C[2]=0,C[6]=0,C[10]=i,C[14]=I,C[3]=0,C[7]=0,C[11]=0,C[15]=1,this}equals(A){let B=this.elements,P=A.elements;for(let Q=0;Q<16;Q++)if(B[Q]!==P[Q])return!1;return!0}fromArray(A,B=0){for(let P=0;P<16;P++)this.elements[P]=A[P+B];return this}toArray(A=[],B=0){let P=this.elements;return A[B]=P[0],A[B+1]=P[1],A[B+2]=P[2],A[B+3]=P[3],A[B+4]=P[4],A[B+5]=P[5],A[B+6]=P[6],A[B+7]=P[7],A[B+8]=P[8],A[B+9]=P[9],A[B+10]=P[10],A[B+11]=P[11],A[B+12]=P[12],A[B+13]=P[13],A[B+14]=P[14],A[B+15]=P[15],A}},rD=new Y,_P=new ZA,Cr=new Y(0,0,0),tr=new Y(1,1,1),XQ=new Y,TC=new Y,uP=new Y,ji=new ZA,Ri=new PP,TP=class w{constructor(A=0,B=0,P=0,Q=w.DEFAULT_ORDER){this.isEuler=!0,this._x=A,this._y=B,this._z=P,this._order=Q}get x(){return this._x}set x(A){this._x=A,this._onChangeCallback()}get y(){return this._y}set y(A){this._y=A,this._onChangeCallback()}get z(){return this._z}set z(A){this._z=A,this._onChangeCallback()}get order(){return this._order}set order(A){this._order=A,this._onChangeCallback()}set(A,B,P,Q=this._order){return this._x=A,this._y=B,this._z=P,this._order=Q,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(A){return this._x=A._x,this._y=A._y,this._z=A._z,this._order=A._order,this._onChangeCallback(),this}setFromRotationMatrix(A,B=this._order,P=!0){let Q=A.elements,D=Q[0],g=Q[4],E=Q[8],e=Q[1],C=Q[5],t=Q[9],o=Q[2],s=Q[6],n=Q[10];switch(B){case"XYZ":this._y=Math.asin(_A(E,-1,1)),Math.abs(E)<.9999999?(this._x=Math.atan2(-t,n),this._z=Math.atan2(-g,D)):(this._x=Math.atan2(s,C),this._z=0);break;case"YXZ":this._x=Math.asin(-_A(t,-1,1)),Math.abs(t)<.9999999?(this._y=Math.atan2(E,n),this._z=Math.atan2(e,C)):(this._y=Math.atan2(-o,D),this._z=0);break;case"ZXY":this._x=Math.asin(_A(s,-1,1)),Math.abs(s)<.9999999?(this._y=Math.atan2(-o,n),this._z=Math.atan2(-g,C)):(this._y=0,this._z=Math.atan2(e,D));break;case"ZYX":this._y=Math.asin(-_A(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(s,n),this._z=Math.atan2(e,D)):(this._x=0,this._z=Math.atan2(-g,C));break;case"YZX":this._z=Math.asin(_A(e,-1,1)),Math.abs(e)<.9999999?(this._x=Math.atan2(-t,C),this._y=Math.atan2(-o,D)):(this._x=0,this._y=Math.atan2(E,n));break;case"XZY":this._z=Math.asin(-_A(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(s,C),this._y=Math.atan2(E,D)):(this._x=Math.atan2(-t,n),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+B)}return this._order=B,P===!0&&this._onChangeCallback(),this}setFromQuaternion(A,B,P){return ji.makeRotationFromQuaternion(A),this.setFromRotationMatrix(ji,B,P)}setFromVector3(A,B=this._order){return this.set(A.x,A.y,A.z,B)}reorder(A){return Ri.setFromEuler(this),this.setFromQuaternion(Ri,A)}equals(A){return A._x===this._x&&A._y===this._y&&A._z===this._z&&A._order===this._order}fromArray(A){return this._x=A[0],this._y=A[1],this._z=A[2],A[3]!==void 0&&(this._order=A[3]),this._onChangeCallback(),this}toArray(A=[],B=0){return A[B]=this._x,A[B+1]=this._y,A[B+2]=this._z,A[B+3]=this._order,A}_onChange(A){return this._onChangeCallback=A,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};TP.DEFAULT_ORDER="XYZ";var Sw=class{constructor(){this.mask=1}set(A){this.mask=(1<<A|0)>>>0}enable(A){this.mask|=1<<A|0}enableAll(){this.mask=-1}toggle(A){this.mask^=1<<A|0}disable(A){this.mask&=~(1<<A|0)}disableAll(){this.mask=0}test(A){return(this.mask&A.mask)!==0}isEnabled(A){return(this.mask&(1<<A|0))!==0}},or=0,ui=new Y,FD=new PP,lQ=new ZA,UC=new Y,Og=new Y,sr=new Y,nr=new PP,xi=new Y(1,0,0),zi=new Y(0,1,0),ki=new Y(0,0,1),di={type:"added"},ir={type:"removed"},MD={type:"childadded",child:null},Bs={type:"childremoved",child:null},cB=class w extends dP{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:or++}),this.uuid=zP(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=w.DEFAULT_UP.clone();let A=new Y,B=new TP,P=new PP,Q=new Y(1,1,1);function D(){P.setFromEuler(B,!1)}function g(){B.setFromQuaternion(P,void 0,!1)}B._onChange(D),P._onChange(g),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:A},rotation:{configurable:!0,enumerable:!0,value:B},quaternion:{configurable:!0,enumerable:!0,value:P},scale:{configurable:!0,enumerable:!0,value:Q},modelViewMatrix:{value:new ZA},normalMatrix:{value:new PB}}),this.matrix=new ZA,this.matrixWorld=new ZA,this.matrixAutoUpdate=w.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=w.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Sw,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(A){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(A),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(A){return this.quaternion.premultiply(A),this}setRotationFromAxisAngle(A,B){this.quaternion.setFromAxisAngle(A,B)}setRotationFromEuler(A){this.quaternion.setFromEuler(A,!0)}setRotationFromMatrix(A){this.quaternion.setFromRotationMatrix(A)}setRotationFromQuaternion(A){this.quaternion.copy(A)}rotateOnAxis(A,B){return FD.setFromAxisAngle(A,B),this.quaternion.multiply(FD),this}rotateOnWorldAxis(A,B){return FD.setFromAxisAngle(A,B),this.quaternion.premultiply(FD),this}rotateX(A){return this.rotateOnAxis(xi,A)}rotateY(A){return this.rotateOnAxis(zi,A)}rotateZ(A){return this.rotateOnAxis(ki,A)}translateOnAxis(A,B){return ui.copy(A).applyQuaternion(this.quaternion),this.position.add(ui.multiplyScalar(B)),this}translateX(A){return this.translateOnAxis(xi,A)}translateY(A){return this.translateOnAxis(zi,A)}translateZ(A){return this.translateOnAxis(ki,A)}localToWorld(A){return this.updateWorldMatrix(!0,!1),A.applyMatrix4(this.matrixWorld)}worldToLocal(A){return this.updateWorldMatrix(!0,!1),A.applyMatrix4(lQ.copy(this.matrixWorld).invert())}lookAt(A,B,P){A.isVector3?UC.copy(A):UC.set(A,B,P);let Q=this.parent;this.updateWorldMatrix(!0,!1),Og.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?lQ.lookAt(Og,UC,this.up):lQ.lookAt(UC,Og,this.up),this.quaternion.setFromRotationMatrix(lQ),Q&&(lQ.extractRotation(Q.matrixWorld),FD.setFromRotationMatrix(lQ),this.quaternion.premultiply(FD.invert()))}add(A){if(arguments.length>1){for(let B=0;B<arguments.length;B++)this.add(arguments[B]);return this}return A===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",A),this):(A&&A.isObject3D?(A.removeFromParent(),A.parent=this,this.children.push(A),A.dispatchEvent(di),MD.child=A,this.dispatchEvent(MD),MD.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",A),this)}remove(A){if(arguments.length>1){for(let P=0;P<arguments.length;P++)this.remove(arguments[P]);return this}let B=this.children.indexOf(A);return B!==-1&&(A.parent=null,this.children.splice(B,1),A.dispatchEvent(ir),Bs.child=A,this.dispatchEvent(Bs),Bs.child=null),this}removeFromParent(){let A=this.parent;return A!==null&&A.remove(this),this}clear(){return this.remove(...this.children)}attach(A){return this.updateWorldMatrix(!0,!1),lQ.copy(this.matrixWorld).invert(),A.parent!==null&&(A.parent.updateWorldMatrix(!0,!1),lQ.multiply(A.parent.matrixWorld)),A.applyMatrix4(lQ),A.removeFromParent(),A.parent=this,this.children.push(A),A.updateWorldMatrix(!1,!0),A.dispatchEvent(di),MD.child=A,this.dispatchEvent(MD),MD.child=null,this}getObjectById(A){return this.getObjectByProperty("id",A)}getObjectByName(A){return this.getObjectByProperty("name",A)}getObjectByProperty(A,B){if(this[A]===B)return this;for(let P=0,Q=this.children.length;P<Q;P++){let g=this.children[P].getObjectByProperty(A,B);if(g!==void 0)return g}}getObjectsByProperty(A,B,P=[]){this[A]===B&&P.push(this);let Q=this.children;for(let D=0,g=Q.length;D<g;D++)Q[D].getObjectsByProperty(A,B,P);return P}getWorldPosition(A){return this.updateWorldMatrix(!0,!1),A.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(A){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Og,A,sr),A}getWorldScale(A){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Og,nr,A),A}getWorldDirection(A){this.updateWorldMatrix(!0,!1);let B=this.matrixWorld.elements;return A.set(B[8],B[9],B[10]).normalize()}raycast(){}traverse(A){A(this);let B=this.children;for(let P=0,Q=B.length;P<Q;P++)B[P].traverse(A)}traverseVisible(A){if(this.visible===!1)return;A(this);let B=this.children;for(let P=0,Q=B.length;P<Q;P++)B[P].traverseVisible(A)}traverseAncestors(A){let B=this.parent;B!==null&&(A(B),B.traverseAncestors(A))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(A){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||A)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,A=!0);let B=this.children;for(let P=0,Q=B.length;P<Q;P++)B[P].updateMatrixWorld(A)}updateWorldMatrix(A,B){let P=this.parent;if(A===!0&&P!==null&&P.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),B===!0){let Q=this.children;for(let D=0,g=Q.length;D<g;D++)Q[D].updateWorldMatrix(!1,!0)}}toJSON(A){let B=A===void 0||typeof A=="string",P={};B&&(A={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},P.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let Q={};Q.uuid=this.uuid,Q.type=this.type,this.name!==""&&(Q.name=this.name),this.castShadow===!0&&(Q.castShadow=!0),this.receiveShadow===!0&&(Q.receiveShadow=!0),this.visible===!1&&(Q.visible=!1),this.frustumCulled===!1&&(Q.frustumCulled=!1),this.renderOrder!==0&&(Q.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(Q.userData=this.userData),Q.layers=this.layers.mask,Q.matrix=this.matrix.toArray(),Q.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(Q.matrixAutoUpdate=!1),this.isInstancedMesh&&(Q.type="InstancedMesh",Q.count=this.count,Q.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(Q.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(Q.type="BatchedMesh",Q.perObjectFrustumCulled=this.perObjectFrustumCulled,Q.sortObjects=this.sortObjects,Q.drawRanges=this._drawRanges,Q.reservedRanges=this._reservedRanges,Q.geometryInfo=this._geometryInfo.map(E=>({...E,boundingBox:E.boundingBox?E.boundingBox.toJSON():void 0,boundingSphere:E.boundingSphere?E.boundingSphere.toJSON():void 0})),Q.instanceInfo=this._instanceInfo.map(E=>({...E})),Q.availableInstanceIds=this._availableInstanceIds.slice(),Q.availableGeometryIds=this._availableGeometryIds.slice(),Q.nextIndexStart=this._nextIndexStart,Q.nextVertexStart=this._nextVertexStart,Q.geometryCount=this._geometryCount,Q.maxInstanceCount=this._maxInstanceCount,Q.maxVertexCount=this._maxVertexCount,Q.maxIndexCount=this._maxIndexCount,Q.geometryInitialized=this._geometryInitialized,Q.matricesTexture=this._matricesTexture.toJSON(A),Q.indirectTexture=this._indirectTexture.toJSON(A),this._colorsTexture!==null&&(Q.colorsTexture=this._colorsTexture.toJSON(A)),this.boundingSphere!==null&&(Q.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(Q.boundingBox=this.boundingBox.toJSON()));function D(E,e){return E[e.uuid]===void 0&&(E[e.uuid]=e.toJSON(A)),e.uuid}if(this.isScene)this.background&&(this.background.isColor?Q.background=this.background.toJSON():this.background.isTexture&&(Q.background=this.background.toJSON(A).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(Q.environment=this.environment.toJSON(A).uuid);else if(this.isMesh||this.isLine||this.isPoints){Q.geometry=D(A.geometries,this.geometry);let E=this.geometry.parameters;if(E!==void 0&&E.shapes!==void 0){let e=E.shapes;if(Array.isArray(e))for(let C=0,t=e.length;C<t;C++){let o=e[C];D(A.shapes,o)}else D(A.shapes,e)}}if(this.isSkinnedMesh&&(Q.bindMode=this.bindMode,Q.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(D(A.skeletons,this.skeleton),Q.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let E=[];for(let e=0,C=this.material.length;e<C;e++)E.push(D(A.materials,this.material[e]));Q.material=E}else Q.material=D(A.materials,this.material);if(this.children.length>0){Q.children=[];for(let E=0;E<this.children.length;E++)Q.children.push(this.children[E].toJSON(A).object)}if(this.animations.length>0){Q.animations=[];for(let E=0;E<this.animations.length;E++){let e=this.animations[E];Q.animations.push(D(A.animations,e))}}if(B){let E=g(A.geometries),e=g(A.materials),C=g(A.textures),t=g(A.images),o=g(A.shapes),s=g(A.skeletons),n=g(A.animations),i=g(A.nodes);E.length>0&&(P.geometries=E),e.length>0&&(P.materials=e),C.length>0&&(P.textures=C),t.length>0&&(P.images=t),o.length>0&&(P.shapes=o),s.length>0&&(P.skeletons=s),n.length>0&&(P.animations=n),i.length>0&&(P.nodes=i)}return P.object=Q,P;function g(E){let e=[];for(let C in E){let t=E[C];delete t.metadata,e.push(t)}return e}}clone(A){return new this.constructor().copy(this,A)}copy(A,B=!0){if(this.name=A.name,this.up.copy(A.up),this.position.copy(A.position),this.rotation.order=A.rotation.order,this.quaternion.copy(A.quaternion),this.scale.copy(A.scale),this.matrix.copy(A.matrix),this.matrixWorld.copy(A.matrixWorld),this.matrixAutoUpdate=A.matrixAutoUpdate,this.matrixWorldAutoUpdate=A.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=A.matrixWorldNeedsUpdate,this.layers.mask=A.layers.mask,this.visible=A.visible,this.castShadow=A.castShadow,this.receiveShadow=A.receiveShadow,this.frustumCulled=A.frustumCulled,this.renderOrder=A.renderOrder,this.animations=A.animations.slice(),this.userData=JSON.parse(JSON.stringify(A.userData)),B===!0)for(let P=0;P<A.children.length;P++){let Q=A.children[P];this.add(Q.clone())}return this}};cB.DEFAULT_UP=new Y(0,1,0);cB.DEFAULT_MATRIX_AUTO_UPDATE=!0;cB.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var $P=new Y,jQ=new Y,Ps=new Y,RQ=new Y,aD=new Y,fD=new Y,pi=new Y,Qs=new Y,ws=new Y,Ds=new Y,gs=new nB,Es=new nB,es=new nB,BQ=class w{constructor(A=new Y,B=new Y,P=new Y){this.a=A,this.b=B,this.c=P}static getNormal(A,B,P,Q){Q.subVectors(P,B),$P.subVectors(A,B),Q.cross($P);let D=Q.lengthSq();return D>0?Q.multiplyScalar(1/Math.sqrt(D)):Q.set(0,0,0)}static getBarycoord(A,B,P,Q,D){$P.subVectors(Q,B),jQ.subVectors(P,B),Ps.subVectors(A,B);let g=$P.dot($P),E=$P.dot(jQ),e=$P.dot(Ps),C=jQ.dot(jQ),t=jQ.dot(Ps),o=g*C-E*E;if(o===0)return D.set(0,0,0),null;let s=1/o,n=(C*e-E*t)*s,i=(g*t-E*e)*s;return D.set(1-n-i,i,n)}static containsPoint(A,B,P,Q){return this.getBarycoord(A,B,P,Q,RQ)===null?!1:RQ.x>=0&&RQ.y>=0&&RQ.x+RQ.y<=1}static getInterpolation(A,B,P,Q,D,g,E,e){return this.getBarycoord(A,B,P,Q,RQ)===null?(e.x=0,e.y=0,"z"in e&&(e.z=0),"w"in e&&(e.w=0),null):(e.setScalar(0),e.addScaledVector(D,RQ.x),e.addScaledVector(g,RQ.y),e.addScaledVector(E,RQ.z),e)}static getInterpolatedAttribute(A,B,P,Q,D,g){return gs.setScalar(0),Es.setScalar(0),es.setScalar(0),gs.fromBufferAttribute(A,B),Es.fromBufferAttribute(A,P),es.fromBufferAttribute(A,Q),g.setScalar(0),g.addScaledVector(gs,D.x),g.addScaledVector(Es,D.y),g.addScaledVector(es,D.z),g}static isFrontFacing(A,B,P,Q){return $P.subVectors(P,B),jQ.subVectors(A,B),$P.cross(jQ).dot(Q)<0}set(A,B,P){return this.a.copy(A),this.b.copy(B),this.c.copy(P),this}setFromPointsAndIndices(A,B,P,Q){return this.a.copy(A[B]),this.b.copy(A[P]),this.c.copy(A[Q]),this}setFromAttributeAndIndices(A,B,P,Q){return this.a.fromBufferAttribute(A,B),this.b.fromBufferAttribute(A,P),this.c.fromBufferAttribute(A,Q),this}clone(){return new this.constructor().copy(this)}copy(A){return this.a.copy(A.a),this.b.copy(A.b),this.c.copy(A.c),this}getArea(){return $P.subVectors(this.c,this.b),jQ.subVectors(this.a,this.b),$P.cross(jQ).length()*.5}getMidpoint(A){return A.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(A){return w.getNormal(this.a,this.b,this.c,A)}getPlane(A){return A.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(A,B){return w.getBarycoord(A,this.a,this.b,this.c,B)}getInterpolation(A,B,P,Q,D){return w.getInterpolation(A,this.a,this.b,this.c,B,P,Q,D)}containsPoint(A){return w.containsPoint(A,this.a,this.b,this.c)}isFrontFacing(A){return w.isFrontFacing(this.a,this.b,this.c,A)}intersectsBox(A){return A.intersectsTriangle(this)}closestPointToPoint(A,B){let P=this.a,Q=this.b,D=this.c,g,E;aD.subVectors(Q,P),fD.subVectors(D,P),Qs.subVectors(A,P);let e=aD.dot(Qs),C=fD.dot(Qs);if(e<=0&&C<=0)return B.copy(P);ws.subVectors(A,Q);let t=aD.dot(ws),o=fD.dot(ws);if(t>=0&&o<=t)return B.copy(Q);let s=e*o-t*C;if(s<=0&&e>=0&&t<=0)return g=e/(e-t),B.copy(P).addScaledVector(aD,g);Ds.subVectors(A,D);let n=aD.dot(Ds),i=fD.dot(Ds);if(i>=0&&n<=i)return B.copy(D);let I=n*C-e*i;if(I<=0&&C>=0&&i<=0)return E=C/(C-i),B.copy(P).addScaledVector(fD,E);let h=t*i-n*o;if(h<=0&&o-t>=0&&n-i>=0)return pi.subVectors(D,Q),E=(o-t)/(o-t+(n-i)),B.copy(Q).addScaledVector(pi,E);let c=1/(h+I+s);return g=I*c,E=s*c,B.copy(P).addScaledVector(aD,g).addScaledVector(fD,E)}equals(A){return A.a.equals(this.a)&&A.b.equals(this.b)&&A.c.equals(this.c)}},Ic={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},VQ={h:0,s:0,l:0},lC={h:0,s:0,l:0};function Cs(w,A,B){return B<0&&(B+=1),B>1&&(B-=1),B<1/6?w+(A-w)*6*B:B<1/2?A:B<2/3?w+(A-w)*6*(2/3-B):w}var YA=class{constructor(A,B,P){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(A,B,P)}set(A,B,P){if(B===void 0&&P===void 0){let Q=A;Q&&Q.isColor?this.copy(Q):typeof Q=="number"?this.setHex(Q):typeof Q=="string"&&this.setStyle(Q)}else this.setRGB(A,B,P);return this}setScalar(A){return this.r=A,this.g=A,this.b=A,this}setHex(A,B=BP){return A=Math.floor(A),this.r=(A>>16&255)/255,this.g=(A>>8&255)/255,this.b=(A&255)/255,oB.colorSpaceToWorking(this,B),this}setRGB(A,B,P,Q=oB.workingColorSpace){return this.r=A,this.g=B,this.b=P,oB.colorSpaceToWorking(this,Q),this}setHSL(A,B,P,Q=oB.workingColorSpace){if(A=pn(A,1),B=_A(B,0,1),P=_A(P,0,1),B===0)this.r=this.g=this.b=P;else{let D=P<=.5?P*(1+B):P+B-P*B,g=2*P-D;this.r=Cs(g,D,A+1/3),this.g=Cs(g,D,A),this.b=Cs(g,D,A-1/3)}return oB.colorSpaceToWorking(this,Q),this}setStyle(A,B=BP){function P(D){D!==void 0&&parseFloat(D)<1&&console.warn("THREE.Color: Alpha component of "+A+" will be ignored.")}let Q;if(Q=/^(\w+)\(([^\)]*)\)/.exec(A)){let D,g=Q[1],E=Q[2];switch(g){case"rgb":case"rgba":if(D=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(E))return P(D[4]),this.setRGB(Math.min(255,parseInt(D[1],10))/255,Math.min(255,parseInt(D[2],10))/255,Math.min(255,parseInt(D[3],10))/255,B);if(D=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(E))return P(D[4]),this.setRGB(Math.min(100,parseInt(D[1],10))/100,Math.min(100,parseInt(D[2],10))/100,Math.min(100,parseInt(D[3],10))/100,B);break;case"hsl":case"hsla":if(D=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(E))return P(D[4]),this.setHSL(parseFloat(D[1])/360,parseFloat(D[2])/100,parseFloat(D[3])/100,B);break;default:console.warn("THREE.Color: Unknown color model "+A)}}else if(Q=/^\#([A-Fa-f\d]+)$/.exec(A)){let D=Q[1],g=D.length;if(g===3)return this.setRGB(parseInt(D.charAt(0),16)/15,parseInt(D.charAt(1),16)/15,parseInt(D.charAt(2),16)/15,B);if(g===6)return this.setHex(parseInt(D,16),B);console.warn("THREE.Color: Invalid hex color "+A)}else if(A&&A.length>0)return this.setColorName(A,B);return this}setColorName(A,B=BP){let P=Ic[A.toLowerCase()];return P!==void 0?this.setHex(P,B):console.warn("THREE.Color: Unknown color "+A),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(A){return this.r=A.r,this.g=A.g,this.b=A.b,this}copySRGBToLinear(A){return this.r=kQ(A.r),this.g=kQ(A.g),this.b=kQ(A.b),this}copyLinearToSRGB(A){return this.r=vD(A.r),this.g=vD(A.g),this.b=vD(A.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(A=BP){return oB.workingToColorSpace(gP.copy(this),A),Math.round(_A(gP.r*255,0,255))*65536+Math.round(_A(gP.g*255,0,255))*256+Math.round(_A(gP.b*255,0,255))}getHexString(A=BP){return("000000"+this.getHex(A).toString(16)).slice(-6)}getHSL(A,B=oB.workingColorSpace){oB.workingToColorSpace(gP.copy(this),B);let P=gP.r,Q=gP.g,D=gP.b,g=Math.max(P,Q,D),E=Math.min(P,Q,D),e,C,t=(E+g)/2;if(E===g)e=0,C=0;else{let o=g-E;switch(C=t<=.5?o/(g+E):o/(2-g-E),g){case P:e=(Q-D)/o+(Q<D?6:0);break;case Q:e=(D-P)/o+2;break;case D:e=(P-Q)/o+4;break}e/=6}return A.h=e,A.s=C,A.l=t,A}getRGB(A,B=oB.workingColorSpace){return oB.workingToColorSpace(gP.copy(this),B),A.r=gP.r,A.g=gP.g,A.b=gP.b,A}getStyle(A=BP){oB.workingToColorSpace(gP.copy(this),A);let B=gP.r,P=gP.g,Q=gP.b;return A!==BP?`color(${A} ${B.toFixed(3)} ${P.toFixed(3)} ${Q.toFixed(3)})`:`rgb(${Math.round(B*255)},${Math.round(P*255)},${Math.round(Q*255)})`}offsetHSL(A,B,P){return this.getHSL(VQ),this.setHSL(VQ.h+A,VQ.s+B,VQ.l+P)}add(A){return this.r+=A.r,this.g+=A.g,this.b+=A.b,this}addColors(A,B){return this.r=A.r+B.r,this.g=A.g+B.g,this.b=A.b+B.b,this}addScalar(A){return this.r+=A,this.g+=A,this.b+=A,this}sub(A){return this.r=Math.max(0,this.r-A.r),this.g=Math.max(0,this.g-A.g),this.b=Math.max(0,this.b-A.b),this}multiply(A){return this.r*=A.r,this.g*=A.g,this.b*=A.b,this}multiplyScalar(A){return this.r*=A,this.g*=A,this.b*=A,this}lerp(A,B){return this.r+=(A.r-this.r)*B,this.g+=(A.g-this.g)*B,this.b+=(A.b-this.b)*B,this}lerpColors(A,B,P){return this.r=A.r+(B.r-A.r)*P,this.g=A.g+(B.g-A.g)*P,this.b=A.b+(B.b-A.b)*P,this}lerpHSL(A,B){this.getHSL(VQ),A.getHSL(lC);let P=$g(VQ.h,lC.h,B),Q=$g(VQ.s,lC.s,B),D=$g(VQ.l,lC.l,B);return this.setHSL(P,Q,D),this}setFromVector3(A){return this.r=A.x,this.g=A.y,this.b=A.z,this}applyMatrix3(A){let B=this.r,P=this.g,Q=this.b,D=A.elements;return this.r=D[0]*B+D[3]*P+D[6]*Q,this.g=D[1]*B+D[4]*P+D[7]*Q,this.b=D[2]*B+D[5]*P+D[8]*Q,this}equals(A){return A.r===this.r&&A.g===this.g&&A.b===this.b}fromArray(A,B=0){return this.r=A[B],this.g=A[B+1],this.b=A[B+2],this}toArray(A=[],B=0){return A[B]=this.r,A[B+1]=this.g,A[B+2]=this.b,A}fromBufferAttribute(A,B){return this.r=A.getX(B),this.g=A.getY(B),this.b=A.getZ(B),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},gP=new YA;YA.NAMES=Ic;var cr=0,mB=class extends dP{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:cr++}),this.uuid=zP(),this.name="",this.type="Material",this.blending=Bw,this.side=cQ,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=PE,this.blendDst=QE,this.blendEquation=dQ,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new YA(0,0,0),this.blendAlpha=0,this.depthFunc=Pw,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=et,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_Q,this.stencilZFail=_Q,this.stencilZPass=_Q,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(A){this._alphaTest>0!=A>0&&this.version++,this._alphaTest=A}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(A){if(A!==void 0)for(let B in A){let P=A[B];if(P===void 0){console.warn(`THREE.Material: parameter '${B}' has value of undefined.`);continue}let Q=this[B];if(Q===void 0){console.warn(`THREE.Material: '${B}' is not a property of THREE.${this.type}.`);continue}Q&&Q.isColor?Q.set(P):Q&&Q.isVector3&&P&&P.isVector3?Q.copy(P):this[B]=P}}toJSON(A){let B=A===void 0||typeof A=="string";B&&(A={textures:{},images:{}});let P={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};P.uuid=this.uuid,P.type=this.type,this.name!==""&&(P.name=this.name),this.color&&this.color.isColor&&(P.color=this.color.getHex()),this.roughness!==void 0&&(P.roughness=this.roughness),this.metalness!==void 0&&(P.metalness=this.metalness),this.sheen!==void 0&&(P.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(P.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(P.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(P.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(P.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(P.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(P.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(P.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(P.shininess=this.shininess),this.clearcoat!==void 0&&(P.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(P.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(P.clearcoatMap=this.clearcoatMap.toJSON(A).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(P.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(A).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(P.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(A).uuid,P.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(P.sheenColorMap=this.sheenColorMap.toJSON(A).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(P.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(A).uuid),this.dispersion!==void 0&&(P.dispersion=this.dispersion),this.iridescence!==void 0&&(P.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(P.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(P.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(P.iridescenceMap=this.iridescenceMap.toJSON(A).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(P.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(A).uuid),this.anisotropy!==void 0&&(P.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(P.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(P.anisotropyMap=this.anisotropyMap.toJSON(A).uuid),this.map&&this.map.isTexture&&(P.map=this.map.toJSON(A).uuid),this.matcap&&this.matcap.isTexture&&(P.matcap=this.matcap.toJSON(A).uuid),this.alphaMap&&this.alphaMap.isTexture&&(P.alphaMap=this.alphaMap.toJSON(A).uuid),this.lightMap&&this.lightMap.isTexture&&(P.lightMap=this.lightMap.toJSON(A).uuid,P.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(P.aoMap=this.aoMap.toJSON(A).uuid,P.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(P.bumpMap=this.bumpMap.toJSON(A).uuid,P.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(P.normalMap=this.normalMap.toJSON(A).uuid,P.normalMapType=this.normalMapType,P.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(P.displacementMap=this.displacementMap.toJSON(A).uuid,P.displacementScale=this.displacementScale,P.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(P.roughnessMap=this.roughnessMap.toJSON(A).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(P.metalnessMap=this.metalnessMap.toJSON(A).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(P.emissiveMap=this.emissiveMap.toJSON(A).uuid),this.specularMap&&this.specularMap.isTexture&&(P.specularMap=this.specularMap.toJSON(A).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(P.specularIntensityMap=this.specularIntensityMap.toJSON(A).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(P.specularColorMap=this.specularColorMap.toJSON(A).uuid),this.envMap&&this.envMap.isTexture&&(P.envMap=this.envMap.toJSON(A).uuid,this.combine!==void 0&&(P.combine=this.combine)),this.envMapRotation!==void 0&&(P.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(P.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(P.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(P.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(P.gradientMap=this.gradientMap.toJSON(A).uuid),this.transmission!==void 0&&(P.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(P.transmissionMap=this.transmissionMap.toJSON(A).uuid),this.thickness!==void 0&&(P.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(P.thicknessMap=this.thicknessMap.toJSON(A).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(P.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(P.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(P.size=this.size),this.shadowSide!==null&&(P.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(P.sizeAttenuation=this.sizeAttenuation),this.blending!==Bw&&(P.blending=this.blending),this.side!==cQ&&(P.side=this.side),this.vertexColors===!0&&(P.vertexColors=!0),this.opacity<1&&(P.opacity=this.opacity),this.transparent===!0&&(P.transparent=!0),this.blendSrc!==PE&&(P.blendSrc=this.blendSrc),this.blendDst!==QE&&(P.blendDst=this.blendDst),this.blendEquation!==dQ&&(P.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(P.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(P.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(P.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(P.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(P.blendAlpha=this.blendAlpha),this.depthFunc!==Pw&&(P.depthFunc=this.depthFunc),this.depthTest===!1&&(P.depthTest=this.depthTest),this.depthWrite===!1&&(P.depthWrite=this.depthWrite),this.colorWrite===!1&&(P.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(P.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==et&&(P.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(P.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(P.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==_Q&&(P.stencilFail=this.stencilFail),this.stencilZFail!==_Q&&(P.stencilZFail=this.stencilZFail),this.stencilZPass!==_Q&&(P.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(P.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(P.rotation=this.rotation),this.polygonOffset===!0&&(P.polygonOffset=!0),this.polygonOffsetFactor!==0&&(P.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(P.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(P.linewidth=this.linewidth),this.dashSize!==void 0&&(P.dashSize=this.dashSize),this.gapSize!==void 0&&(P.gapSize=this.gapSize),this.scale!==void 0&&(P.scale=this.scale),this.dithering===!0&&(P.dithering=!0),this.alphaTest>0&&(P.alphaTest=this.alphaTest),this.alphaHash===!0&&(P.alphaHash=!0),this.alphaToCoverage===!0&&(P.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(P.premultipliedAlpha=!0),this.forceSinglePass===!0&&(P.forceSinglePass=!0),this.wireframe===!0&&(P.wireframe=!0),this.wireframeLinewidth>1&&(P.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(P.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(P.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(P.flatShading=!0),this.visible===!1&&(P.visible=!1),this.toneMapped===!1&&(P.toneMapped=!1),this.fog===!1&&(P.fog=!1),Object.keys(this.userData).length>0&&(P.userData=this.userData);function Q(D){let g=[];for(let E in D){let e=D[E];delete e.metadata,g.push(e)}return g}if(B){let D=Q(A.textures),g=Q(A.images);D.length>0&&(P.textures=D),g.length>0&&(P.images=g)}return P}clone(){return new this.constructor().copy(this)}copy(A){this.name=A.name,this.blending=A.blending,this.side=A.side,this.vertexColors=A.vertexColors,this.opacity=A.opacity,this.transparent=A.transparent,this.blendSrc=A.blendSrc,this.blendDst=A.blendDst,this.blendEquation=A.blendEquation,this.blendSrcAlpha=A.blendSrcAlpha,this.blendDstAlpha=A.blendDstAlpha,this.blendEquationAlpha=A.blendEquationAlpha,this.blendColor.copy(A.blendColor),this.blendAlpha=A.blendAlpha,this.depthFunc=A.depthFunc,this.depthTest=A.depthTest,this.depthWrite=A.depthWrite,this.stencilWriteMask=A.stencilWriteMask,this.stencilFunc=A.stencilFunc,this.stencilRef=A.stencilRef,this.stencilFuncMask=A.stencilFuncMask,this.stencilFail=A.stencilFail,this.stencilZFail=A.stencilZFail,this.stencilZPass=A.stencilZPass,this.stencilWrite=A.stencilWrite;let B=A.clippingPlanes,P=null;if(B!==null){let Q=B.length;P=new Array(Q);for(let D=0;D!==Q;++D)P[D]=B[D].clone()}return this.clippingPlanes=P,this.clipIntersection=A.clipIntersection,this.clipShadows=A.clipShadows,this.shadowSide=A.shadowSide,this.colorWrite=A.colorWrite,this.precision=A.precision,this.polygonOffset=A.polygonOffset,this.polygonOffsetFactor=A.polygonOffsetFactor,this.polygonOffsetUnits=A.polygonOffsetUnits,this.dithering=A.dithering,this.alphaTest=A.alphaTest,this.alphaHash=A.alphaHash,this.alphaToCoverage=A.alphaToCoverage,this.premultipliedAlpha=A.premultipliedAlpha,this.forceSinglePass=A.forceSinglePass,this.visible=A.visible,this.toneMapped=A.toneMapped,this.userData=JSON.parse(JSON.stringify(A.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(A){A===!0&&this.version++}},wQ=class extends mB{constructor(A){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new YA(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new TP,this.combine=cg,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(A)}copy(A){return super.copy(A),this.color.copy(A.color),this.map=A.map,this.lightMap=A.lightMap,this.lightMapIntensity=A.lightMapIntensity,this.aoMap=A.aoMap,this.aoMapIntensity=A.aoMapIntensity,this.specularMap=A.specularMap,this.alphaMap=A.alphaMap,this.envMap=A.envMap,this.envMapRotation.copy(A.envMapRotation),this.combine=A.combine,this.reflectivity=A.reflectivity,this.refractionRatio=A.refractionRatio,this.wireframe=A.wireframe,this.wireframeLinewidth=A.wireframeLinewidth,this.wireframeLinecap=A.wireframeLinecap,this.wireframeLinejoin=A.wireframeLinejoin,this.fog=A.fog,this}},xQ=hr();function hr(){let w=new ArrayBuffer(4),A=new Float32Array(w),B=new Uint32Array(w),P=new Uint32Array(512),Q=new Uint32Array(512);for(let e=0;e<256;++e){let C=e-127;C<-27?(P[e]=0,P[e|256]=32768,Q[e]=24,Q[e|256]=24):C<-14?(P[e]=1024>>-C-14,P[e|256]=1024>>-C-14|32768,Q[e]=-C-1,Q[e|256]=-C-1):C<=15?(P[e]=C+15<<10,P[e|256]=C+15<<10|32768,Q[e]=13,Q[e|256]=13):C<128?(P[e]=31744,P[e|256]=64512,Q[e]=24,Q[e|256]=24):(P[e]=31744,P[e|256]=64512,Q[e]=13,Q[e|256]=13)}let D=new Uint32Array(2048),g=new Uint32Array(64),E=new Uint32Array(64);for(let e=1;e<1024;++e){let C=e<<13,t=0;for(;(C&8388608)===0;)C<<=1,t-=8388608;C&=-8388609,t+=947912704,D[e]=C|t}for(let e=1024;e<2048;++e)D[e]=939524096+(e-1024<<13);for(let e=1;e<31;++e)g[e]=e<<23;g[31]=1199570944,g[32]=2147483648;for(let e=33;e<63;++e)g[e]=2147483648+(e-32<<23);g[63]=3347054592;for(let e=1;e<64;++e)e!==32&&(E[e]=1024);return{floatView:A,uint32View:B,baseTable:P,shiftTable:Q,mantissaTable:D,exponentTable:g,offsetTable:E}}function fP(w){Math.abs(w)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),w=_A(w,-65504,65504),xQ.floatView[0]=w;let A=xQ.uint32View[0],B=A>>23&511;return xQ.baseTable[B]+((A&8388607)>>xQ.shiftTable[B])}function Zg(w){let A=w>>10;return xQ.uint32View[0]=xQ.mantissaTable[xQ.offsetTable[A]+(w&1023)]+xQ.exponentTable[A],xQ.floatView[0]}var ot=class{static toHalfFloat(A){return fP(A)}static fromHalfFloat(A){return Zg(A)}},NB=new Y,jC=new HA,Ir=0,hB=class{constructor(A,B,P=!1){if(Array.isArray(A))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ir++}),this.name="",this.array=A,this.itemSize=B,this.count=A!==void 0?A.length/B:0,this.normalized=P,this.usage=OD,this.updateRanges=[],this.gpuType=rP,this.version=0}onUploadCallback(){}set needsUpdate(A){A===!0&&this.version++}setUsage(A){return this.usage=A,this}addUpdateRange(A,B){this.updateRanges.push({start:A,count:B})}clearUpdateRanges(){this.updateRanges.length=0}copy(A){return this.name=A.name,this.array=new A.array.constructor(A.array),this.itemSize=A.itemSize,this.count=A.count,this.normalized=A.normalized,this.usage=A.usage,this.gpuType=A.gpuType,this}copyAt(A,B,P){A*=this.itemSize,P*=B.itemSize;for(let Q=0,D=this.itemSize;Q<D;Q++)this.array[A+Q]=B.array[P+Q];return this}copyArray(A){return this.array.set(A),this}applyMatrix3(A){if(this.itemSize===2)for(let B=0,P=this.count;B<P;B++)jC.fromBufferAttribute(this,B),jC.applyMatrix3(A),this.setXY(B,jC.x,jC.y);else if(this.itemSize===3)for(let B=0,P=this.count;B<P;B++)NB.fromBufferAttribute(this,B),NB.applyMatrix3(A),this.setXYZ(B,NB.x,NB.y,NB.z);return this}applyMatrix4(A){for(let B=0,P=this.count;B<P;B++)NB.fromBufferAttribute(this,B),NB.applyMatrix4(A),this.setXYZ(B,NB.x,NB.y,NB.z);return this}applyNormalMatrix(A){for(let B=0,P=this.count;B<P;B++)NB.fromBufferAttribute(this,B),NB.applyNormalMatrix(A),this.setXYZ(B,NB.x,NB.y,NB.z);return this}transformDirection(A){for(let B=0,P=this.count;B<P;B++)NB.fromBufferAttribute(this,B),NB.transformDirection(A),this.setXYZ(B,NB.x,NB.y,NB.z);return this}set(A,B=0){return this.array.set(A,B),this}getComponent(A,B){let P=this.array[A*this.itemSize+B];return this.normalized&&(P=hP(P,this.array)),P}setComponent(A,B,P){return this.normalized&&(P=wB(P,this.array)),this.array[A*this.itemSize+B]=P,this}getX(A){let B=this.array[A*this.itemSize];return this.normalized&&(B=hP(B,this.array)),B}setX(A,B){return this.normalized&&(B=wB(B,this.array)),this.array[A*this.itemSize]=B,this}getY(A){let B=this.array[A*this.itemSize+1];return this.normalized&&(B=hP(B,this.array)),B}setY(A,B){return this.normalized&&(B=wB(B,this.array)),this.array[A*this.itemSize+1]=B,this}getZ(A){let B=this.array[A*this.itemSize+2];return this.normalized&&(B=hP(B,this.array)),B}setZ(A,B){return this.normalized&&(B=wB(B,this.array)),this.array[A*this.itemSize+2]=B,this}getW(A){let B=this.array[A*this.itemSize+3];return this.normalized&&(B=hP(B,this.array)),B}setW(A,B){return this.normalized&&(B=wB(B,this.array)),this.array[A*this.itemSize+3]=B,this}setXY(A,B,P){return A*=this.itemSize,this.normalized&&(B=wB(B,this.array),P=wB(P,this.array)),this.array[A+0]=B,this.array[A+1]=P,this}setXYZ(A,B,P,Q){return A*=this.itemSize,this.normalized&&(B=wB(B,this.array),P=wB(P,this.array),Q=wB(Q,this.array)),this.array[A+0]=B,this.array[A+1]=P,this.array[A+2]=Q,this}setXYZW(A,B,P,Q,D){return A*=this.itemSize,this.normalized&&(B=wB(B,this.array),P=wB(P,this.array),Q=wB(Q,this.array),D=wB(D,this.array)),this.array[A+0]=B,this.array[A+1]=P,this.array[A+2]=Q,this.array[A+3]=D,this}onUpload(A){return this.onUploadCallback=A,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let A={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(A.name=this.name),this.usage!==OD&&(A.usage=this.usage),A}},st=class extends hB{constructor(A,B,P){super(new Int8Array(A),B,P)}},nt=class extends hB{constructor(A,B,P){super(new Uint8Array(A),B,P)}},it=class extends hB{constructor(A,B,P){super(new Uint8ClampedArray(A),B,P)}},ct=class extends hB{constructor(A,B,P){super(new Int16Array(A),B,P)}},mD=class extends hB{constructor(A,B,P){super(new Uint16Array(A),B,P)}},ht=class extends hB{constructor(A,B,P){super(new Int32Array(A),B,P)}},bD=class extends hB{constructor(A,B,P){super(new Uint32Array(A),B,P)}},It=class extends hB{constructor(A,B,P){super(new Uint16Array(A),B,P),this.isFloat16BufferAttribute=!0}getX(A){let B=Zg(this.array[A*this.itemSize]);return this.normalized&&(B=hP(B,this.array)),B}setX(A,B){return this.normalized&&(B=wB(B,this.array)),this.array[A*this.itemSize]=fP(B),this}getY(A){let B=Zg(this.array[A*this.itemSize+1]);return this.normalized&&(B=hP(B,this.array)),B}setY(A,B){return this.normalized&&(B=wB(B,this.array)),this.array[A*this.itemSize+1]=fP(B),this}getZ(A){let B=Zg(this.array[A*this.itemSize+2]);return this.normalized&&(B=hP(B,this.array)),B}setZ(A,B){return this.normalized&&(B=wB(B,this.array)),this.array[A*this.itemSize+2]=fP(B),this}getW(A){let B=Zg(this.array[A*this.itemSize+3]);return this.normalized&&(B=hP(B,this.array)),B}setW(A,B){return this.normalized&&(B=wB(B,this.array)),this.array[A*this.itemSize+3]=fP(B),this}setXY(A,B,P){return A*=this.itemSize,this.normalized&&(B=wB(B,this.array),P=wB(P,this.array)),this.array[A+0]=fP(B),this.array[A+1]=fP(P),this}setXYZ(A,B,P,Q){return A*=this.itemSize,this.normalized&&(B=wB(B,this.array),P=wB(P,this.array),Q=wB(Q,this.array)),this.array[A+0]=fP(B),this.array[A+1]=fP(P),this.array[A+2]=fP(Q),this}setXYZW(A,B,P,Q,D){return A*=this.itemSize,this.normalized&&(B=wB(B,this.array),P=wB(P,this.array),Q=wB(Q,this.array),D=wB(D,this.array)),this.array[A+0]=fP(B),this.array[A+1]=fP(P),this.array[A+2]=fP(Q),this.array[A+3]=fP(D),this}},yA=class extends hB{constructor(A,B,P){super(new Float32Array(A),B,P)}},rr=0,mP=new ZA,ts=new cB,HD=new Y,xP=new WB,Lg=new WB,_B=new Y,QB=class w extends dP{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:rr++}),this.uuid=zP(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(A){return Array.isArray(A)?this.index=new(vn(A)?bD:mD)(A,1):this.index=A,this}setIndirect(A){return this.indirect=A,this}getIndirect(){return this.indirect}getAttribute(A){return this.attributes[A]}setAttribute(A,B){return this.attributes[A]=B,this}deleteAttribute(A){return delete this.attributes[A],this}hasAttribute(A){return this.attributes[A]!==void 0}addGroup(A,B,P=0){this.groups.push({start:A,count:B,materialIndex:P})}clearGroups(){this.groups=[]}setDrawRange(A,B){this.drawRange.start=A,this.drawRange.count=B}applyMatrix4(A){let B=this.attributes.position;B!==void 0&&(B.applyMatrix4(A),B.needsUpdate=!0);let P=this.attributes.normal;if(P!==void 0){let D=new PB().getNormalMatrix(A);P.applyNormalMatrix(D),P.needsUpdate=!0}let Q=this.attributes.tangent;return Q!==void 0&&(Q.transformDirection(A),Q.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(A){return mP.makeRotationFromQuaternion(A),this.applyMatrix4(mP),this}rotateX(A){return mP.makeRotationX(A),this.applyMatrix4(mP),this}rotateY(A){return mP.makeRotationY(A),this.applyMatrix4(mP),this}rotateZ(A){return mP.makeRotationZ(A),this.applyMatrix4(mP),this}translate(A,B,P){return mP.makeTranslation(A,B,P),this.applyMatrix4(mP),this}scale(A,B,P){return mP.makeScale(A,B,P),this.applyMatrix4(mP),this}lookAt(A){return ts.lookAt(A),ts.updateMatrix(),this.applyMatrix4(ts.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(HD).negate(),this.translate(HD.x,HD.y,HD.z),this}setFromPoints(A){let B=this.getAttribute("position");if(B===void 0){let P=[];for(let Q=0,D=A.length;Q<D;Q++){let g=A[Q];P.push(g.x,g.y,g.z||0)}this.setAttribute("position",new yA(P,3))}else{let P=Math.min(A.length,B.count);for(let Q=0;Q<P;Q++){let D=A[Q];B.setXYZ(Q,D.x,D.y,D.z||0)}A.length>B.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),B.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new WB);let A=this.attributes.position,B=this.morphAttributes.position;if(A&&A.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Y(-1/0,-1/0,-1/0),new Y(1/0,1/0,1/0));return}if(A!==void 0){if(this.boundingBox.setFromBufferAttribute(A),B)for(let P=0,Q=B.length;P<Q;P++){let D=B[P];xP.setFromBufferAttribute(D),this.morphTargetsRelative?(_B.addVectors(this.boundingBox.min,xP.min),this.boundingBox.expandByPoint(_B),_B.addVectors(this.boundingBox.max,xP.max),this.boundingBox.expandByPoint(_B)):(this.boundingBox.expandByPoint(xP.min),this.boundingBox.expandByPoint(xP.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new LB);let A=this.attributes.position,B=this.morphAttributes.position;if(A&&A.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Y,1/0);return}if(A){let P=this.boundingSphere.center;if(xP.setFromBufferAttribute(A),B)for(let D=0,g=B.length;D<g;D++){let E=B[D];Lg.setFromBufferAttribute(E),this.morphTargetsRelative?(_B.addVectors(xP.min,Lg.min),xP.expandByPoint(_B),_B.addVectors(xP.max,Lg.max),xP.expandByPoint(_B)):(xP.expandByPoint(Lg.min),xP.expandByPoint(Lg.max))}xP.getCenter(P);let Q=0;for(let D=0,g=A.count;D<g;D++)_B.fromBufferAttribute(A,D),Q=Math.max(Q,P.distanceToSquared(_B));if(B)for(let D=0,g=B.length;D<g;D++){let E=B[D],e=this.morphTargetsRelative;for(let C=0,t=E.count;C<t;C++)_B.fromBufferAttribute(E,C),e&&(HD.fromBufferAttribute(A,C),_B.add(HD)),Q=Math.max(Q,P.distanceToSquared(_B))}this.boundingSphere.radius=Math.sqrt(Q),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let A=this.index,B=this.attributes;if(A===null||B.position===void 0||B.normal===void 0||B.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let P=B.position,Q=B.normal,D=B.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new hB(new Float32Array(4*P.count),4));let g=this.getAttribute("tangent"),E=[],e=[];for(let p=0;p<P.count;p++)E[p]=new Y,e[p]=new Y;let C=new Y,t=new Y,o=new Y,s=new HA,n=new HA,i=new HA,I=new Y,h=new Y;function c(p,f,a){C.fromBufferAttribute(P,p),t.fromBufferAttribute(P,f),o.fromBufferAttribute(P,a),s.fromBufferAttribute(D,p),n.fromBufferAttribute(D,f),i.fromBufferAttribute(D,a),t.sub(C),o.sub(C),n.sub(s),i.sub(s);let k=1/(n.x*i.y-i.x*n.y);isFinite(k)&&(I.copy(t).multiplyScalar(i.y).addScaledVector(o,-n.y).multiplyScalar(k),h.copy(o).multiplyScalar(n.x).addScaledVector(t,-i.x).multiplyScalar(k),E[p].add(I),E[f].add(I),E[a].add(I),e[p].add(h),e[f].add(h),e[a].add(h))}let r=this.groups;r.length===0&&(r=[{start:0,count:A.count}]);for(let p=0,f=r.length;p<f;++p){let a=r[p],k=a.start,O=a.count;for(let V=k,Z=k+O;V<Z;V+=3)c(A.getX(V+0),A.getX(V+1),A.getX(V+2))}let F=new Y,M=new Y,j=new Y,U=new Y;function d(p){j.fromBufferAttribute(Q,p),U.copy(j);let f=E[p];F.copy(f),F.sub(j.multiplyScalar(j.dot(f))).normalize(),M.crossVectors(U,f);let k=M.dot(e[p])<0?-1:1;g.setXYZW(p,F.x,F.y,F.z,k)}for(let p=0,f=r.length;p<f;++p){let a=r[p],k=a.start,O=a.count;for(let V=k,Z=k+O;V<Z;V+=3)d(A.getX(V+0)),d(A.getX(V+1)),d(A.getX(V+2))}}computeVertexNormals(){let A=this.index,B=this.getAttribute("position");if(B!==void 0){let P=this.getAttribute("normal");if(P===void 0)P=new hB(new Float32Array(B.count*3),3),this.setAttribute("normal",P);else for(let s=0,n=P.count;s<n;s++)P.setXYZ(s,0,0,0);let Q=new Y,D=new Y,g=new Y,E=new Y,e=new Y,C=new Y,t=new Y,o=new Y;if(A)for(let s=0,n=A.count;s<n;s+=3){let i=A.getX(s+0),I=A.getX(s+1),h=A.getX(s+2);Q.fromBufferAttribute(B,i),D.fromBufferAttribute(B,I),g.fromBufferAttribute(B,h),t.subVectors(g,D),o.subVectors(Q,D),t.cross(o),E.fromBufferAttribute(P,i),e.fromBufferAttribute(P,I),C.fromBufferAttribute(P,h),E.add(t),e.add(t),C.add(t),P.setXYZ(i,E.x,E.y,E.z),P.setXYZ(I,e.x,e.y,e.z),P.setXYZ(h,C.x,C.y,C.z)}else for(let s=0,n=B.count;s<n;s+=3)Q.fromBufferAttribute(B,s+0),D.fromBufferAttribute(B,s+1),g.fromBufferAttribute(B,s+2),t.subVectors(g,D),o.subVectors(Q,D),t.cross(o),P.setXYZ(s+0,t.x,t.y,t.z),P.setXYZ(s+1,t.x,t.y,t.z),P.setXYZ(s+2,t.x,t.y,t.z);this.normalizeNormals(),P.needsUpdate=!0}}normalizeNormals(){let A=this.attributes.normal;for(let B=0,P=A.count;B<P;B++)_B.fromBufferAttribute(A,B),_B.normalize(),A.setXYZ(B,_B.x,_B.y,_B.z)}toNonIndexed(){function A(E,e){let C=E.array,t=E.itemSize,o=E.normalized,s=new C.constructor(e.length*t),n=0,i=0;for(let I=0,h=e.length;I<h;I++){E.isInterleavedBufferAttribute?n=e[I]*E.data.stride+E.offset:n=e[I]*t;for(let c=0;c<t;c++)s[i++]=C[n++]}return new hB(s,t,o)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let B=new w,P=this.index.array,Q=this.attributes;for(let E in Q){let e=Q[E],C=A(e,P);B.setAttribute(E,C)}let D=this.morphAttributes;for(let E in D){let e=[],C=D[E];for(let t=0,o=C.length;t<o;t++){let s=C[t],n=A(s,P);e.push(n)}B.morphAttributes[E]=e}B.morphTargetsRelative=this.morphTargetsRelative;let g=this.groups;for(let E=0,e=g.length;E<e;E++){let C=g[E];B.addGroup(C.start,C.count,C.materialIndex)}return B}toJSON(){let A={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(A.uuid=this.uuid,A.type=this.type,this.name!==""&&(A.name=this.name),Object.keys(this.userData).length>0&&(A.userData=this.userData),this.parameters!==void 0){let e=this.parameters;for(let C in e)e[C]!==void 0&&(A[C]=e[C]);return A}A.data={attributes:{}};let B=this.index;B!==null&&(A.data.index={type:B.array.constructor.name,array:Array.prototype.slice.call(B.array)});let P=this.attributes;for(let e in P){let C=P[e];A.data.attributes[e]=C.toJSON(A.data)}let Q={},D=!1;for(let e in this.morphAttributes){let C=this.morphAttributes[e],t=[];for(let o=0,s=C.length;o<s;o++){let n=C[o];t.push(n.toJSON(A.data))}t.length>0&&(Q[e]=t,D=!0)}D&&(A.data.morphAttributes=Q,A.data.morphTargetsRelative=this.morphTargetsRelative);let g=this.groups;g.length>0&&(A.data.groups=JSON.parse(JSON.stringify(g)));let E=this.boundingSphere;return E!==null&&(A.data.boundingSphere=E.toJSON()),A}clone(){return new this.constructor().copy(this)}copy(A){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let B={};this.name=A.name;let P=A.index;P!==null&&this.setIndex(P.clone());let Q=A.attributes;for(let C in Q){let t=Q[C];this.setAttribute(C,t.clone(B))}let D=A.morphAttributes;for(let C in D){let t=[],o=D[C];for(let s=0,n=o.length;s<n;s++)t.push(o[s].clone(B));this.morphAttributes[C]=t}this.morphTargetsRelative=A.morphTargetsRelative;let g=A.groups;for(let C=0,t=g.length;C<t;C++){let o=g[C];this.addGroup(o.start,o.count,o.materialIndex)}let E=A.boundingBox;E!==null&&(this.boundingBox=E.clone());let e=A.boundingSphere;return e!==null&&(this.boundingSphere=e.clone()),this.drawRange.start=A.drawRange.start,this.drawRange.count=A.drawRange.count,this.userData=A.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},vi=new ZA,fw=new pQ,RC=new LB,Yi=new Y,uC=new Y,xC=new Y,zC=new Y,os=new Y,kC=new Y,Gi=new Y,dC=new Y,zB=class extends cB{constructor(A=new QB,B=new wQ){super(),this.isMesh=!0,this.type="Mesh",this.geometry=A,this.material=B,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(A,B){return super.copy(A,B),A.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=A.morphTargetInfluences.slice()),A.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},A.morphTargetDictionary)),this.material=Array.isArray(A.material)?A.material.slice():A.material,this.geometry=A.geometry,this}updateMorphTargets(){let B=this.geometry.morphAttributes,P=Object.keys(B);if(P.length>0){let Q=B[P[0]];if(Q!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let D=0,g=Q.length;D<g;D++){let E=Q[D].name||String(D);this.morphTargetInfluences.push(0),this.morphTargetDictionary[E]=D}}}}getVertexPosition(A,B){let P=this.geometry,Q=P.attributes.position,D=P.morphAttributes.position,g=P.morphTargetsRelative;B.fromBufferAttribute(Q,A);let E=this.morphTargetInfluences;if(D&&E){kC.set(0,0,0);for(let e=0,C=D.length;e<C;e++){let t=E[e],o=D[e];t!==0&&(os.fromBufferAttribute(o,A),g?kC.addScaledVector(os,t):kC.addScaledVector(os.sub(B),t))}B.add(kC)}return B}raycast(A,B){let P=this.geometry,Q=this.material,D=this.matrixWorld;Q!==void 0&&(P.boundingSphere===null&&P.computeBoundingSphere(),RC.copy(P.boundingSphere),RC.applyMatrix4(D),fw.copy(A.ray).recast(A.near),!(RC.containsPoint(fw.origin)===!1&&(fw.intersectSphere(RC,Yi)===null||fw.origin.distanceToSquared(Yi)>(A.far-A.near)**2))&&(vi.copy(D).invert(),fw.copy(A.ray).applyMatrix4(vi),!(P.boundingBox!==null&&fw.intersectsBox(P.boundingBox)===!1)&&this._computeIntersections(A,B,fw)))}_computeIntersections(A,B,P){let Q,D=this.geometry,g=this.material,E=D.index,e=D.attributes.position,C=D.attributes.uv,t=D.attributes.uv1,o=D.attributes.normal,s=D.groups,n=D.drawRange;if(E!==null)if(Array.isArray(g))for(let i=0,I=s.length;i<I;i++){let h=s[i],c=g[h.materialIndex],r=Math.max(h.start,n.start),F=Math.min(E.count,Math.min(h.start+h.count,n.start+n.count));for(let M=r,j=F;M<j;M+=3){let U=E.getX(M),d=E.getX(M+1),p=E.getX(M+2);Q=pC(this,c,A,P,C,t,o,U,d,p),Q&&(Q.faceIndex=Math.floor(M/3),Q.face.materialIndex=h.materialIndex,B.push(Q))}}else{let i=Math.max(0,n.start),I=Math.min(E.count,n.start+n.count);for(let h=i,c=I;h<c;h+=3){let r=E.getX(h),F=E.getX(h+1),M=E.getX(h+2);Q=pC(this,g,A,P,C,t,o,r,F,M),Q&&(Q.faceIndex=Math.floor(h/3),B.push(Q))}}else if(e!==void 0)if(Array.isArray(g))for(let i=0,I=s.length;i<I;i++){let h=s[i],c=g[h.materialIndex],r=Math.max(h.start,n.start),F=Math.min(e.count,Math.min(h.start+h.count,n.start+n.count));for(let M=r,j=F;M<j;M+=3){let U=M,d=M+1,p=M+2;Q=pC(this,c,A,P,C,t,o,U,d,p),Q&&(Q.faceIndex=Math.floor(M/3),Q.face.materialIndex=h.materialIndex,B.push(Q))}}else{let i=Math.max(0,n.start),I=Math.min(e.count,n.start+n.count);for(let h=i,c=I;h<c;h+=3){let r=h,F=h+1,M=h+2;Q=pC(this,g,A,P,C,t,o,r,F,M),Q&&(Q.faceIndex=Math.floor(h/3),B.push(Q))}}}};function Fr(w,A,B,P,Q,D,g,E){let e;if(A.side===tP?e=P.intersectTriangle(g,D,Q,!0,E):e=P.intersectTriangle(Q,D,g,A.side===cQ,E),e===null)return null;dC.copy(E),dC.applyMatrix4(w.matrixWorld);let C=B.ray.origin.distanceTo(dC);return C<B.near||C>B.far?null:{distance:C,point:dC.clone(),object:w}}function pC(w,A,B,P,Q,D,g,E,e,C){w.getVertexPosition(E,uC),w.getVertexPosition(e,xC),w.getVertexPosition(C,zC);let t=Fr(w,A,B,P,uC,xC,zC,Gi);if(t){let o=new Y;BQ.getBarycoord(Gi,uC,xC,zC,o),Q&&(t.uv=BQ.getInterpolatedAttribute(Q,E,e,C,o,new HA)),D&&(t.uv1=BQ.getInterpolatedAttribute(D,E,e,C,o,new HA)),g&&(t.normal=BQ.getInterpolatedAttribute(g,E,e,C,o,new Y),t.normal.dot(P.direction)>0&&t.normal.multiplyScalar(-1));let s={a:E,b:e,c:C,normal:new Y,materialIndex:0};BQ.getNormal(uC,xC,zC,s.normal),t.face=s,t.barycoord=o}return t}var Dw=class w extends QB{constructor(A=1,B=1,P=1,Q=1,D=1,g=1){super(),this.type="BoxGeometry",this.parameters={width:A,height:B,depth:P,widthSegments:Q,heightSegments:D,depthSegments:g};let E=this;Q=Math.floor(Q),D=Math.floor(D),g=Math.floor(g);let e=[],C=[],t=[],o=[],s=0,n=0;i("z","y","x",-1,-1,P,B,A,g,D,0),i("z","y","x",1,-1,P,B,-A,g,D,1),i("x","z","y",1,1,A,P,B,Q,g,2),i("x","z","y",1,-1,A,P,-B,Q,g,3),i("x","y","z",1,-1,A,B,P,Q,D,4),i("x","y","z",-1,-1,A,B,-P,Q,D,5),this.setIndex(e),this.setAttribute("position",new yA(C,3)),this.setAttribute("normal",new yA(t,3)),this.setAttribute("uv",new yA(o,2));function i(I,h,c,r,F,M,j,U,d,p,f){let a=M/d,k=j/p,O=M/2,V=j/2,Z=U/2,PA=d+1,T=p+1,N=0,G=0,l=new Y;for(let m=0;m<T;m++){let BA=m*k-V;for(let X=0;X<PA;X++){let nA=X*a-O;l[I]=nA*r,l[h]=BA*F,l[c]=Z,C.push(l.x,l.y,l.z),l[I]=0,l[h]=0,l[c]=U>0?1:-1,t.push(l.x,l.y,l.z),o.push(X/d),o.push(1-m/p),N+=1}}for(let m=0;m<p;m++)for(let BA=0;BA<d;BA++){let X=s+BA+PA*m,nA=s+BA+PA*(m+1),hA=s+(BA+1)+PA*(m+1),IA=s+(BA+1)+PA*m;e.push(X,nA,IA),e.push(nA,hA,IA),G+=6}E.addGroup(n,G,f),n+=G,s+=N}}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}static fromJSON(A){return new w(A.width,A.height,A.depth,A.widthSegments,A.heightSegments,A.depthSegments)}};function BD(w){let A={};for(let B in w){A[B]={};for(let P in w[B]){let Q=w[B][P];Q&&(Q.isColor||Q.isMatrix3||Q.isMatrix4||Q.isVector2||Q.isVector3||Q.isVector4||Q.isTexture||Q.isQuaternion)?Q.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),A[B][P]=null):A[B][P]=Q.clone():Array.isArray(Q)?A[B][P]=Q.slice():A[B][P]=Q}}return A}function oP(w){let A={};for(let B=0;B<w.length;B++){let P=BD(w[B]);for(let Q in P)A[Q]=P[Q]}return A}function Mr(w){let A=[];for(let B=0;B<w.length;B++)A.push(w[B].clone());return A}function Gn(w){let A=w.getRenderTarget();return A===null?w.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:oB.workingColorSpace}var Nn={clone:BD,merge:oP},ar=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,fr=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,CP=class extends mB{constructor(A){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ar,this.fragmentShader=fr,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,A!==void 0&&this.setValues(A)}copy(A){return super.copy(A),this.fragmentShader=A.fragmentShader,this.vertexShader=A.vertexShader,this.uniforms=BD(A.uniforms),this.uniformsGroups=Mr(A.uniformsGroups),this.defines=Object.assign({},A.defines),this.wireframe=A.wireframe,this.wireframeLinewidth=A.wireframeLinewidth,this.fog=A.fog,this.lights=A.lights,this.clipping=A.clipping,this.extensions=Object.assign({},A.extensions),this.glslVersion=A.glslVersion,this}toJSON(A){let B=super.toJSON(A);B.glslVersion=this.glslVersion,B.uniforms={};for(let Q in this.uniforms){let g=this.uniforms[Q].value;g&&g.isTexture?B.uniforms[Q]={type:"t",value:g.toJSON(A).uuid}:g&&g.isColor?B.uniforms[Q]={type:"c",value:g.getHex()}:g&&g.isVector2?B.uniforms[Q]={type:"v2",value:g.toArray()}:g&&g.isVector3?B.uniforms[Q]={type:"v3",value:g.toArray()}:g&&g.isVector4?B.uniforms[Q]={type:"v4",value:g.toArray()}:g&&g.isMatrix3?B.uniforms[Q]={type:"m3",value:g.toArray()}:g&&g.isMatrix4?B.uniforms[Q]={type:"m4",value:g.toArray()}:B.uniforms[Q]={value:g}}Object.keys(this.defines).length>0&&(B.defines=this.defines),B.vertexShader=this.vertexShader,B.fragmentShader=this.fragmentShader,B.lights=this.lights,B.clipping=this.clipping;let P={};for(let Q in this.extensions)this.extensions[Q]===!0&&(P[Q]=!0);return Object.keys(P).length>0&&(B.extensions=P),B}},Ow=class extends cB{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ZA,this.projectionMatrix=new ZA,this.projectionMatrixInverse=new ZA,this.coordinateSystem=HP,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(A,B){return super.copy(A,B),this.matrixWorldInverse.copy(A.matrixWorldInverse),this.projectionMatrix.copy(A.projectionMatrix),this.projectionMatrixInverse.copy(A.projectionMatrixInverse),this.coordinateSystem=A.coordinateSystem,this}getWorldDirection(A){return super.getWorldDirection(A).negate()}updateMatrixWorld(A){super.updateMatrixWorld(A),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(A,B){super.updateWorldMatrix(A,B),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ZQ=new Y,Ni=new HA,Si=new HA,SB=class extends Ow{constructor(A=50,B=1,P=.1,Q=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=A,this.zoom=1,this.near=P,this.far=Q,this.focus=10,this.aspect=B,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(A,B){return super.copy(A,B),this.fov=A.fov,this.zoom=A.zoom,this.near=A.near,this.far=A.far,this.focus=A.focus,this.aspect=A.aspect,this.view=A.view===null?null:Object.assign({},A.view),this.filmGauge=A.filmGauge,this.filmOffset=A.filmOffset,this}setFocalLength(A){let B=.5*this.getFilmHeight()/A;this.fov=Yw*2*Math.atan(B),this.updateProjectionMatrix()}getFocalLength(){let A=Math.tan(dw*.5*this.fov);return .5*this.getFilmHeight()/A}getEffectiveFOV(){return Yw*2*Math.atan(Math.tan(dw*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(A,B,P){ZQ.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),B.set(ZQ.x,ZQ.y).multiplyScalar(-A/ZQ.z),ZQ.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),P.set(ZQ.x,ZQ.y).multiplyScalar(-A/ZQ.z)}getViewSize(A,B){return this.getViewBounds(A,Ni,Si),B.subVectors(Si,Ni)}setViewOffset(A,B,P,Q,D,g){this.aspect=A/B,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=A,this.view.fullHeight=B,this.view.offsetX=P,this.view.offsetY=Q,this.view.width=D,this.view.height=g,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let A=this.near,B=A*Math.tan(dw*.5*this.fov)/this.zoom,P=2*B,Q=this.aspect*P,D=-.5*Q,g=this.view;if(this.view!==null&&this.view.enabled){let e=g.fullWidth,C=g.fullHeight;D+=g.offsetX*Q/e,B-=g.offsetY*P/C,Q*=g.width/e,P*=g.height/C}let E=this.filmOffset;E!==0&&(D+=A*E/this.getFilmWidth()),this.projectionMatrix.makePerspective(D,D+Q,B,B-P,A,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(A){let B=super.toJSON(A);return B.object.fov=this.fov,B.object.zoom=this.zoom,B.object.near=this.near,B.object.far=this.far,B.object.focus=this.focus,B.object.aspect=this.aspect,this.view!==null&&(B.object.view=Object.assign({},this.view)),B.object.filmGauge=this.filmGauge,B.object.filmOffset=this.filmOffset,B}},TD=-90,UD=1,gE=class extends cB{constructor(A,B,P){super(),this.type="CubeCamera",this.renderTarget=P,this.coordinateSystem=null,this.activeMipmapLevel=0;let Q=new SB(TD,UD,A,B);Q.layers=this.layers,this.add(Q);let D=new SB(TD,UD,A,B);D.layers=this.layers,this.add(D);let g=new SB(TD,UD,A,B);g.layers=this.layers,this.add(g);let E=new SB(TD,UD,A,B);E.layers=this.layers,this.add(E);let e=new SB(TD,UD,A,B);e.layers=this.layers,this.add(e);let C=new SB(TD,UD,A,B);C.layers=this.layers,this.add(C)}updateCoordinateSystem(){let A=this.coordinateSystem,B=this.children.concat(),[P,Q,D,g,E,e]=B;for(let C of B)this.remove(C);if(A===HP)P.up.set(0,1,0),P.lookAt(1,0,0),Q.up.set(0,1,0),Q.lookAt(-1,0,0),D.up.set(0,0,-1),D.lookAt(0,1,0),g.up.set(0,0,1),g.lookAt(0,-1,0),E.up.set(0,1,0),E.lookAt(0,0,1),e.up.set(0,1,0),e.lookAt(0,0,-1);else if(A===vw)P.up.set(0,-1,0),P.lookAt(-1,0,0),Q.up.set(0,-1,0),Q.lookAt(1,0,0),D.up.set(0,0,1),D.lookAt(0,1,0),g.up.set(0,0,-1),g.lookAt(0,-1,0),E.up.set(0,-1,0),E.lookAt(0,0,1),e.up.set(0,-1,0),e.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+A);for(let C of B)this.add(C),C.updateMatrixWorld()}update(A,B){this.parent===null&&this.updateMatrixWorld();let{renderTarget:P,activeMipmapLevel:Q}=this;this.coordinateSystem!==A.coordinateSystem&&(this.coordinateSystem=A.coordinateSystem,this.updateCoordinateSystem());let[D,g,E,e,C,t]=this.children,o=A.getRenderTarget(),s=A.getActiveCubeFace(),n=A.getActiveMipmapLevel(),i=A.xr.enabled;A.xr.enabled=!1;let I=P.texture.generateMipmaps;P.texture.generateMipmaps=!1,A.setRenderTarget(P,0,Q),A.render(B,D),A.setRenderTarget(P,1,Q),A.render(B,g),A.setRenderTarget(P,2,Q),A.render(B,E),A.setRenderTarget(P,3,Q),A.render(B,e),A.setRenderTarget(P,4,Q),A.render(B,C),P.texture.generateMipmaps=I,A.setRenderTarget(P,5,Q),A.render(B,t),A.setRenderTarget(o,s,n),A.xr.enabled=i,P.texture.needsPMREMUpdate=!0}},gw=class extends xB{constructor(A=[],B=MQ,P,Q,D,g,E,e,C,t){super(A,B,P,Q,D,g,E,e,C,t),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(A){this.image=A}},EE=class extends pP{constructor(A=1,B={}){super(A,A,B),this.isWebGLCubeRenderTarget=!0;let P={width:A,height:A,depth:1},Q=[P,P,P,P,P,P];this.texture=new gw(Q),this._setTextureOptions(B),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(A,B){this.texture.type=B.type,this.texture.colorSpace=B.colorSpace,this.texture.generateMipmaps=B.generateMipmaps,this.texture.minFilter=B.minFilter,this.texture.magFilter=B.magFilter;let P={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},Q=new Dw(5,5,5),D=new CP({name:"CubemapFromEquirect",uniforms:BD(P.uniforms),vertexShader:P.vertexShader,fragmentShader:P.fragmentShader,side:tP,blending:rQ});D.uniforms.tEquirect.value=B;let g=new zB(Q,D),E=B.minFilter;return B.minFilter===GP&&(B.minFilter=OB),new gE(1,10,this).update(A,g),B.minFilter=E,g.geometry.dispose(),g.material.dispose(),this}clear(A,B=!0,P=!0,Q=!0){let D=A.getRenderTarget();for(let g=0;g<6;g++)A.setRenderTarget(this,g),A.clear(B,P,Q);A.setRenderTarget(D)}},zQ=class extends cB{constructor(){super(),this.isGroup=!0,this.type="Group"}},Hr={type:"move"},Lw=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new zQ,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new zQ,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Y,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Y),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new zQ,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Y,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Y),this._grip}dispatchEvent(A){return this._targetRay!==null&&this._targetRay.dispatchEvent(A),this._grip!==null&&this._grip.dispatchEvent(A),this._hand!==null&&this._hand.dispatchEvent(A),this}connect(A){if(A&&A.hand){let B=this._hand;if(B)for(let P of A.hand.values())this._getHandJoint(B,P)}return this.dispatchEvent({type:"connected",data:A}),this}disconnect(A){return this.dispatchEvent({type:"disconnected",data:A}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(A,B,P){let Q=null,D=null,g=null,E=this._targetRay,e=this._grip,C=this._hand;if(A&&B.session.visibilityState!=="visible-blurred"){if(C&&A.hand){g=!0;for(let I of A.hand.values()){let h=B.getJointPose(I,P),c=this._getHandJoint(C,I);h!==null&&(c.matrix.fromArray(h.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,c.jointRadius=h.radius),c.visible=h!==null}let t=C.joints["index-finger-tip"],o=C.joints["thumb-tip"],s=t.position.distanceTo(o.position),n=.02,i=.005;C.inputState.pinching&&s>n+i?(C.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:A.handedness,target:this})):!C.inputState.pinching&&s<=n-i&&(C.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:A.handedness,target:this}))}else e!==null&&A.gripSpace&&(D=B.getPose(A.gripSpace,P),D!==null&&(e.matrix.fromArray(D.transform.matrix),e.matrix.decompose(e.position,e.rotation,e.scale),e.matrixWorldNeedsUpdate=!0,D.linearVelocity?(e.hasLinearVelocity=!0,e.linearVelocity.copy(D.linearVelocity)):e.hasLinearVelocity=!1,D.angularVelocity?(e.hasAngularVelocity=!0,e.angularVelocity.copy(D.angularVelocity)):e.hasAngularVelocity=!1));E!==null&&(Q=B.getPose(A.targetRaySpace,P),Q===null&&D!==null&&(Q=D),Q!==null&&(E.matrix.fromArray(Q.transform.matrix),E.matrix.decompose(E.position,E.rotation,E.scale),E.matrixWorldNeedsUpdate=!0,Q.linearVelocity?(E.hasLinearVelocity=!0,E.linearVelocity.copy(Q.linearVelocity)):E.hasLinearVelocity=!1,Q.angularVelocity?(E.hasAngularVelocity=!0,E.angularVelocity.copy(Q.angularVelocity)):E.hasAngularVelocity=!1,this.dispatchEvent(Hr)))}return E!==null&&(E.visible=Q!==null),e!==null&&(e.visible=D!==null),C!==null&&(C.visible=g!==null),this}_getHandJoint(A,B){if(A.joints[B.jointName]===void 0){let P=new zQ;P.matrixAutoUpdate=!1,P.visible=!1,A.joints[B.jointName]=P,A.add(P)}return A.joints[B.jointName]}},eE=class w{constructor(A,B=25e-5){this.isFogExp2=!0,this.name="",this.color=new YA(A),this.density=B}clone(){return new w(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},CE=class w{constructor(A,B=1,P=1e3){this.isFog=!0,this.name="",this.color=new YA(A),this.near=B,this.far=P}clone(){return new w(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},tE=class extends cB{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new TP,this.environmentIntensity=1,this.environmentRotation=new TP,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(A,B){return super.copy(A,B),A.background!==null&&(this.background=A.background.clone()),A.environment!==null&&(this.environment=A.environment.clone()),A.fog!==null&&(this.fog=A.fog.clone()),this.backgroundBlurriness=A.backgroundBlurriness,this.backgroundIntensity=A.backgroundIntensity,this.backgroundRotation.copy(A.backgroundRotation),this.environmentIntensity=A.environmentIntensity,this.environmentRotation.copy(A.environmentRotation),A.overrideMaterial!==null&&(this.overrideMaterial=A.overrideMaterial.clone()),this.matrixAutoUpdate=A.matrixAutoUpdate,this}toJSON(A){let B=super.toJSON(A);return this.fog!==null&&(B.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(B.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(B.object.backgroundIntensity=this.backgroundIntensity),B.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(B.object.environmentIntensity=this.environmentIntensity),B.object.environmentRotation=this.environmentRotation.toArray(),B}},yw=class{constructor(A,B){this.isInterleavedBuffer=!0,this.array=A,this.stride=B,this.count=A!==void 0?A.length/B:0,this.usage=OD,this.updateRanges=[],this.version=0,this.uuid=zP()}onUploadCallback(){}set needsUpdate(A){A===!0&&this.version++}setUsage(A){return this.usage=A,this}addUpdateRange(A,B){this.updateRanges.push({start:A,count:B})}clearUpdateRanges(){this.updateRanges.length=0}copy(A){return this.array=new A.array.constructor(A.array),this.count=A.count,this.stride=A.stride,this.usage=A.usage,this}copyAt(A,B,P){A*=this.stride,P*=B.stride;for(let Q=0,D=this.stride;Q<D;Q++)this.array[A+Q]=B.array[P+Q];return this}set(A,B=0){return this.array.set(A,B),this}clone(A){A.arrayBuffers===void 0&&(A.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=zP()),A.arrayBuffers[this.array.buffer._uuid]===void 0&&(A.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let B=new this.array.constructor(A.arrayBuffers[this.array.buffer._uuid]),P=new this.constructor(B,this.stride);return P.setUsage(this.usage),P}onUpload(A){return this.onUploadCallback=A,this}toJSON(A){return A.arrayBuffers===void 0&&(A.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=zP()),A.arrayBuffers[this.array.buffer._uuid]===void 0&&(A.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},cP=new Y,Ew=class w{constructor(A,B,P,Q=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=A,this.itemSize=B,this.offset=P,this.normalized=Q}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(A){this.data.needsUpdate=A}applyMatrix4(A){for(let B=0,P=this.data.count;B<P;B++)cP.fromBufferAttribute(this,B),cP.applyMatrix4(A),this.setXYZ(B,cP.x,cP.y,cP.z);return this}applyNormalMatrix(A){for(let B=0,P=this.count;B<P;B++)cP.fromBufferAttribute(this,B),cP.applyNormalMatrix(A),this.setXYZ(B,cP.x,cP.y,cP.z);return this}transformDirection(A){for(let B=0,P=this.count;B<P;B++)cP.fromBufferAttribute(this,B),cP.transformDirection(A),this.setXYZ(B,cP.x,cP.y,cP.z);return this}getComponent(A,B){let P=this.array[A*this.data.stride+this.offset+B];return this.normalized&&(P=hP(P,this.array)),P}setComponent(A,B,P){return this.normalized&&(P=wB(P,this.array)),this.data.array[A*this.data.stride+this.offset+B]=P,this}setX(A,B){return this.normalized&&(B=wB(B,this.array)),this.data.array[A*this.data.stride+this.offset]=B,this}setY(A,B){return this.normalized&&(B=wB(B,this.array)),this.data.array[A*this.data.stride+this.offset+1]=B,this}setZ(A,B){return this.normalized&&(B=wB(B,this.array)),this.data.array[A*this.data.stride+this.offset+2]=B,this}setW(A,B){return this.normalized&&(B=wB(B,this.array)),this.data.array[A*this.data.stride+this.offset+3]=B,this}getX(A){let B=this.data.array[A*this.data.stride+this.offset];return this.normalized&&(B=hP(B,this.array)),B}getY(A){let B=this.data.array[A*this.data.stride+this.offset+1];return this.normalized&&(B=hP(B,this.array)),B}getZ(A){let B=this.data.array[A*this.data.stride+this.offset+2];return this.normalized&&(B=hP(B,this.array)),B}getW(A){let B=this.data.array[A*this.data.stride+this.offset+3];return this.normalized&&(B=hP(B,this.array)),B}setXY(A,B,P){return A=A*this.data.stride+this.offset,this.normalized&&(B=wB(B,this.array),P=wB(P,this.array)),this.data.array[A+0]=B,this.data.array[A+1]=P,this}setXYZ(A,B,P,Q){return A=A*this.data.stride+this.offset,this.normalized&&(B=wB(B,this.array),P=wB(P,this.array),Q=wB(Q,this.array)),this.data.array[A+0]=B,this.data.array[A+1]=P,this.data.array[A+2]=Q,this}setXYZW(A,B,P,Q,D){return A=A*this.data.stride+this.offset,this.normalized&&(B=wB(B,this.array),P=wB(P,this.array),Q=wB(Q,this.array),D=wB(D,this.array)),this.data.array[A+0]=B,this.data.array[A+1]=P,this.data.array[A+2]=Q,this.data.array[A+3]=D,this}clone(A){if(A===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let B=[];for(let P=0;P<this.count;P++){let Q=P*this.data.stride+this.offset;for(let D=0;D<this.itemSize;D++)B.push(this.data.array[Q+D])}return new hB(new this.array.constructor(B),this.itemSize,this.normalized)}else return A.interleavedBuffers===void 0&&(A.interleavedBuffers={}),A.interleavedBuffers[this.data.uuid]===void 0&&(A.interleavedBuffers[this.data.uuid]=this.data.clone(A)),new w(A.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(A){if(A===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let B=[];for(let P=0;P<this.count;P++){let Q=P*this.data.stride+this.offset;for(let D=0;D<this.itemSize;D++)B.push(this.data.array[Q+D])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:B,normalized:this.normalized}}else return A.interleavedBuffers===void 0&&(A.interleavedBuffers={}),A.interleavedBuffers[this.data.uuid]===void 0&&(A.interleavedBuffers[this.data.uuid]=this.data.toJSON(A)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},KD=class extends mB{constructor(A){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new YA(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(A)}copy(A){return super.copy(A),this.color.copy(A.color),this.map=A.map,this.alphaMap=A.alphaMap,this.rotation=A.rotation,this.sizeAttenuation=A.sizeAttenuation,this.fog=A.fog,this}},lD,yg=new Y,jD=new Y,RD=new Y,uD=new HA,Wg=new HA,rc=new ZA,vC=new Y,mg=new Y,YC=new Y,Oi=new HA,ss=new HA,Li=new HA,oE=class extends cB{constructor(A=new KD){if(super(),this.isSprite=!0,this.type="Sprite",lD===void 0){lD=new QB;let B=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),P=new yw(B,5);lD.setIndex([0,1,2,0,2,3]),lD.setAttribute("position",new Ew(P,3,0,!1)),lD.setAttribute("uv",new Ew(P,2,3,!1))}this.geometry=lD,this.material=A,this.center=new HA(.5,.5),this.count=1}raycast(A,B){A.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),jD.setFromMatrixScale(this.matrixWorld),rc.copy(A.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(A.camera.matrixWorldInverse,this.matrixWorld),RD.setFromMatrixPosition(this.modelViewMatrix),A.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&jD.multiplyScalar(-RD.z);let P=this.material.rotation,Q,D;P!==0&&(D=Math.cos(P),Q=Math.sin(P));let g=this.center;GC(vC.set(-.5,-.5,0),RD,g,jD,Q,D),GC(mg.set(.5,-.5,0),RD,g,jD,Q,D),GC(YC.set(.5,.5,0),RD,g,jD,Q,D),Oi.set(0,0),ss.set(1,0),Li.set(1,1);let E=A.ray.intersectTriangle(vC,mg,YC,!1,yg);if(E===null&&(GC(mg.set(-.5,.5,0),RD,g,jD,Q,D),ss.set(0,1),E=A.ray.intersectTriangle(vC,YC,mg,!1,yg),E===null))return;let e=A.ray.origin.distanceTo(yg);e<A.near||e>A.far||B.push({distance:e,point:yg.clone(),uv:BQ.getInterpolation(yg,vC,mg,YC,Oi,ss,Li,new HA),face:null,object:this})}copy(A,B){return super.copy(A,B),A.center!==void 0&&this.center.copy(A.center),this.material=A.material,this}};function GC(w,A,B,P,Q,D){uD.subVectors(w,B).addScalar(.5).multiply(P),Q!==void 0?(Wg.x=D*uD.x-Q*uD.y,Wg.y=Q*uD.x+D*uD.y):Wg.copy(uD),w.copy(A),w.x+=Wg.x,w.y+=Wg.y,w.applyMatrix4(rc)}var NC=new Y,yi=new Y,sE=class extends cB{constructor(){super(),this.isLOD=!0,this._currentLevel=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]}}),this.autoUpdate=!0}copy(A){super.copy(A,!1);let B=A.levels;for(let P=0,Q=B.length;P<Q;P++){let D=B[P];this.addLevel(D.object.clone(),D.distance,D.hysteresis)}return this.autoUpdate=A.autoUpdate,this}addLevel(A,B=0,P=0){B=Math.abs(B);let Q=this.levels,D;for(D=0;D<Q.length&&!(B<Q[D].distance);D++);return Q.splice(D,0,{distance:B,hysteresis:P,object:A}),this.add(A),this}removeLevel(A){let B=this.levels;for(let P=0;P<B.length;P++)if(B[P].distance===A){let Q=B.splice(P,1);return this.remove(Q[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getObjectForDistance(A){let B=this.levels;if(B.length>0){let P,Q;for(P=1,Q=B.length;P<Q;P++){let D=B[P].distance;if(B[P].object.visible&&(D-=D*B[P].hysteresis),A<D)break}return B[P-1].object}return null}raycast(A,B){if(this.levels.length>0){NC.setFromMatrixPosition(this.matrixWorld);let Q=A.ray.origin.distanceTo(NC);this.getObjectForDistance(Q).raycast(A,B)}}update(A){let B=this.levels;if(B.length>1){NC.setFromMatrixPosition(A.matrixWorld),yi.setFromMatrixPosition(this.matrixWorld);let P=NC.distanceTo(yi)/A.zoom;B[0].object.visible=!0;let Q,D;for(Q=1,D=B.length;Q<D;Q++){let g=B[Q].distance;if(B[Q].object.visible&&(g-=g*B[Q].hysteresis),P>=g)B[Q-1].object.visible=!1,B[Q].object.visible=!0;else break}for(this._currentLevel=Q-1;Q<D;Q++)B[Q].object.visible=!1}}toJSON(A){let B=super.toJSON(A);this.autoUpdate===!1&&(B.object.autoUpdate=!1),B.object.levels=[];let P=this.levels;for(let Q=0,D=P.length;Q<D;Q++){let g=P[Q];B.object.levels.push({object:g.object.uuid,distance:g.distance,hysteresis:g.hysteresis})}return B}},Wi=new Y,mi=new nB,bi=new nB,Tr=new Y,Ki=new ZA,SC=new Y,ns=new LB,Ji=new ZA,is=new pQ,nE=class extends zB{constructor(A,B){super(A,B),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Et,this.bindMatrix=new ZA,this.bindMatrixInverse=new ZA,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let A=this.geometry;this.boundingBox===null&&(this.boundingBox=new WB),this.boundingBox.makeEmpty();let B=A.getAttribute("position");for(let P=0;P<B.count;P++)this.getVertexPosition(P,SC),this.boundingBox.expandByPoint(SC)}computeBoundingSphere(){let A=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new LB),this.boundingSphere.makeEmpty();let B=A.getAttribute("position");for(let P=0;P<B.count;P++)this.getVertexPosition(P,SC),this.boundingSphere.expandByPoint(SC)}copy(A,B){return super.copy(A,B),this.bindMode=A.bindMode,this.bindMatrix.copy(A.bindMatrix),this.bindMatrixInverse.copy(A.bindMatrixInverse),this.skeleton=A.skeleton,A.boundingBox!==null&&(this.boundingBox=A.boundingBox.clone()),A.boundingSphere!==null&&(this.boundingSphere=A.boundingSphere.clone()),this}raycast(A,B){let P=this.material,Q=this.matrixWorld;P!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ns.copy(this.boundingSphere),ns.applyMatrix4(Q),A.ray.intersectsSphere(ns)!==!1&&(Ji.copy(Q).invert(),is.copy(A.ray).applyMatrix4(Ji),!(this.boundingBox!==null&&is.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(A,B,is)))}getVertexPosition(A,B){return super.getVertexPosition(A,B),this.applyBoneTransform(A,B),B}bind(A,B){this.skeleton=A,B===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),B=this.matrixWorld),this.bindMatrix.copy(B),this.bindMatrixInverse.copy(B).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let A=new nB,B=this.geometry.attributes.skinWeight;for(let P=0,Q=B.count;P<Q;P++){A.fromBufferAttribute(B,P);let D=1/A.manhattanLength();D!==1/0?A.multiplyScalar(D):A.set(1,0,0,0),B.setXYZW(P,A.x,A.y,A.z,A.w)}}updateMatrixWorld(A){super.updateMatrixWorld(A),this.bindMode===Et?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Mn?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(A,B){let P=this.skeleton,Q=this.geometry;mi.fromBufferAttribute(Q.attributes.skinIndex,A),bi.fromBufferAttribute(Q.attributes.skinWeight,A),Wi.copy(B).applyMatrix4(this.bindMatrix),B.set(0,0,0);for(let D=0;D<4;D++){let g=bi.getComponent(D);if(g!==0){let E=mi.getComponent(D);Ki.multiplyMatrices(P.bones[E].matrixWorld,P.boneInverses[E]),B.addScaledVector(Tr.copy(Wi).applyMatrix4(Ki),g)}}return B.applyMatrix4(this.bindMatrixInverse)}},JD=class extends cB{constructor(){super(),this.isBone=!0,this.type="Bone"}},kP=class extends xB{constructor(A=null,B=1,P=1,Q,D,g,E,e,C=$B,t=$B,o,s){super(null,g,E,e,C,t,Q,D,o,s),this.isDataTexture=!0,this.image={data:A,width:B,height:P},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Xi=new ZA,Ur=new ZA,iE=class w{constructor(A=[],B=[]){this.uuid=zP(),this.bones=A.slice(0),this.boneInverses=B,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let A=this.bones,B=this.boneInverses;if(this.boneMatrices=new Float32Array(A.length*16),B.length===0)this.calculateInverses();else if(A.length!==B.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let P=0,Q=this.bones.length;P<Q;P++)this.boneInverses.push(new ZA)}}calculateInverses(){this.boneInverses.length=0;for(let A=0,B=this.bones.length;A<B;A++){let P=new ZA;this.bones[A]&&P.copy(this.bones[A].matrixWorld).invert(),this.boneInverses.push(P)}}pose(){for(let A=0,B=this.bones.length;A<B;A++){let P=this.bones[A];P&&P.matrixWorld.copy(this.boneInverses[A]).invert()}for(let A=0,B=this.bones.length;A<B;A++){let P=this.bones[A];P&&(P.parent&&P.parent.isBone?(P.matrix.copy(P.parent.matrixWorld).invert(),P.matrix.multiply(P.matrixWorld)):P.matrix.copy(P.matrixWorld),P.matrix.decompose(P.position,P.quaternion,P.scale))}}update(){let A=this.bones,B=this.boneInverses,P=this.boneMatrices,Q=this.boneTexture;for(let D=0,g=A.length;D<g;D++){let E=A[D]?A[D].matrixWorld:Ur;Xi.multiplyMatrices(E,B[D]),Xi.toArray(P,D*16)}Q!==null&&(Q.needsUpdate=!0)}clone(){return new w(this.bones,this.boneInverses)}computeBoneTexture(){let A=Math.sqrt(this.bones.length*4);A=Math.ceil(A/4)*4,A=Math.max(A,4);let B=new Float32Array(A*A*4);B.set(this.boneMatrices);let P=new kP(B,A,A,eP,rP);return P.needsUpdate=!0,this.boneMatrices=B,this.boneTexture=P,this}getBoneByName(A){for(let B=0,P=this.bones.length;B<P;B++){let Q=this.bones[B];if(Q.name===A)return Q}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(A,B){this.uuid=A.uuid;for(let P=0,Q=A.bones.length;P<Q;P++){let D=A.bones[P],g=B[D];g===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",D),g=new JD),this.bones.push(g),this.boneInverses.push(new ZA().fromArray(A.boneInverses[P]))}return this.init(),this}toJSON(){let A={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};A.uuid=this.uuid;let B=this.bones,P=this.boneInverses;for(let Q=0,D=B.length;Q<D;Q++){let g=B[Q];A.bones.push(g.uuid);let E=P[Q];A.boneInverses.push(E.toArray())}return A}},vQ=class extends hB{constructor(A,B,P,Q=1){super(A,B,P),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=Q}copy(A){return super.copy(A),this.meshPerAttribute=A.meshPerAttribute,this}toJSON(){let A=super.toJSON();return A.meshPerAttribute=this.meshPerAttribute,A.isInstancedBufferAttribute=!0,A}},xD=new ZA,Vi=new ZA,OC=[],Zi=new WB,lr=new ZA,bg=new zB,Kg=new LB,cE=class extends zB{constructor(A,B,P){super(A,B),this.isInstancedMesh=!0,this.instanceMatrix=new vQ(new Float32Array(P*16),16),this.instanceColor=null,this.morphTexture=null,this.count=P,this.boundingBox=null,this.boundingSphere=null;for(let Q=0;Q<P;Q++)this.setMatrixAt(Q,lr)}computeBoundingBox(){let A=this.geometry,B=this.count;this.boundingBox===null&&(this.boundingBox=new WB),A.boundingBox===null&&A.computeBoundingBox(),this.boundingBox.makeEmpty();for(let P=0;P<B;P++)this.getMatrixAt(P,xD),Zi.copy(A.boundingBox).applyMatrix4(xD),this.boundingBox.union(Zi)}computeBoundingSphere(){let A=this.geometry,B=this.count;this.boundingSphere===null&&(this.boundingSphere=new LB),A.boundingSphere===null&&A.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let P=0;P<B;P++)this.getMatrixAt(P,xD),Kg.copy(A.boundingSphere).applyMatrix4(xD),this.boundingSphere.union(Kg)}copy(A,B){return super.copy(A,B),this.instanceMatrix.copy(A.instanceMatrix),A.morphTexture!==null&&(this.morphTexture=A.morphTexture.clone()),A.instanceColor!==null&&(this.instanceColor=A.instanceColor.clone()),this.count=A.count,A.boundingBox!==null&&(this.boundingBox=A.boundingBox.clone()),A.boundingSphere!==null&&(this.boundingSphere=A.boundingSphere.clone()),this}getColorAt(A,B){B.fromArray(this.instanceColor.array,A*3)}getMatrixAt(A,B){B.fromArray(this.instanceMatrix.array,A*16)}getMorphAt(A,B){let P=B.morphTargetInfluences,Q=this.morphTexture.source.data.data,D=P.length+1,g=A*D+1;for(let E=0;E<P.length;E++)P[E]=Q[g+E]}raycast(A,B){let P=this.matrixWorld,Q=this.count;if(bg.geometry=this.geometry,bg.material=this.material,bg.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Kg.copy(this.boundingSphere),Kg.applyMatrix4(P),A.ray.intersectsSphere(Kg)!==!1))for(let D=0;D<Q;D++){this.getMatrixAt(D,xD),Vi.multiplyMatrices(P,xD),bg.matrixWorld=Vi,bg.raycast(A,OC);for(let g=0,E=OC.length;g<E;g++){let e=OC[g];e.instanceId=D,e.object=this,B.push(e)}OC.length=0}}setColorAt(A,B){this.instanceColor===null&&(this.instanceColor=new vQ(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),B.toArray(this.instanceColor.array,A*3)}setMatrixAt(A,B){B.toArray(this.instanceMatrix.array,A*16)}setMorphAt(A,B){let P=B.morphTargetInfluences,Q=P.length+1;this.morphTexture===null&&(this.morphTexture=new kP(new Float32Array(Q*this.count),Q,this.count,ue,rP));let D=this.morphTexture.source.data.data,g=0;for(let C=0;C<P.length;C++)g+=P[C];let E=this.geometry.morphTargetsRelative?1:1-g,e=Q*A;D[e]=E,D.set(P,e+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},cs=new Y,jr=new Y,Rr=new PB,AQ=class{constructor(A=new Y(1,0,0),B=0){this.isPlane=!0,this.normal=A,this.constant=B}set(A,B){return this.normal.copy(A),this.constant=B,this}setComponents(A,B,P,Q){return this.normal.set(A,B,P),this.constant=Q,this}setFromNormalAndCoplanarPoint(A,B){return this.normal.copy(A),this.constant=-B.dot(this.normal),this}setFromCoplanarPoints(A,B,P){let Q=cs.subVectors(P,B).cross(jr.subVectors(A,B)).normalize();return this.setFromNormalAndCoplanarPoint(Q,A),this}copy(A){return this.normal.copy(A.normal),this.constant=A.constant,this}normalize(){let A=1/this.normal.length();return this.normal.multiplyScalar(A),this.constant*=A,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(A){return this.normal.dot(A)+this.constant}distanceToSphere(A){return this.distanceToPoint(A.center)-A.radius}projectPoint(A,B){return B.copy(A).addScaledVector(this.normal,-this.distanceToPoint(A))}intersectLine(A,B){let P=A.delta(cs),Q=this.normal.dot(P);if(Q===0)return this.distanceToPoint(A.start)===0?B.copy(A.start):null;let D=-(A.start.dot(this.normal)+this.constant)/Q;return D<0||D>1?null:B.copy(A.start).addScaledVector(P,D)}intersectsLine(A){let B=this.distanceToPoint(A.start),P=this.distanceToPoint(A.end);return B<0&&P>0||P<0&&B>0}intersectsBox(A){return A.intersectsPlane(this)}intersectsSphere(A){return A.intersectsPlane(this)}coplanarPoint(A){return A.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(A,B){let P=B||Rr.getNormalMatrix(A),Q=this.coplanarPoint(cs).applyMatrix4(A),D=this.normal.applyMatrix3(P).normalize();return this.constant=-Q.dot(D),this}translate(A){return this.constant-=A.dot(this.normal),this}equals(A){return A.normal.equals(this.normal)&&A.constant===this.constant}clone(){return new this.constructor().copy(this)}},Hw=new LB,ur=new HA(.5,.5),LC=new Y,YQ=class{constructor(A=new AQ,B=new AQ,P=new AQ,Q=new AQ,D=new AQ,g=new AQ){this.planes=[A,B,P,Q,D,g]}set(A,B,P,Q,D,g){let E=this.planes;return E[0].copy(A),E[1].copy(B),E[2].copy(P),E[3].copy(Q),E[4].copy(D),E[5].copy(g),this}copy(A){let B=this.planes;for(let P=0;P<6;P++)B[P].copy(A.planes[P]);return this}setFromProjectionMatrix(A,B=HP,P=!1){let Q=this.planes,D=A.elements,g=D[0],E=D[1],e=D[2],C=D[3],t=D[4],o=D[5],s=D[6],n=D[7],i=D[8],I=D[9],h=D[10],c=D[11],r=D[12],F=D[13],M=D[14],j=D[15];if(Q[0].setComponents(C-g,n-t,c-i,j-r).normalize(),Q[1].setComponents(C+g,n+t,c+i,j+r).normalize(),Q[2].setComponents(C+E,n+o,c+I,j+F).normalize(),Q[3].setComponents(C-E,n-o,c-I,j-F).normalize(),P)Q[4].setComponents(e,s,h,M).normalize(),Q[5].setComponents(C-e,n-s,c-h,j-M).normalize();else if(Q[4].setComponents(C-e,n-s,c-h,j-M).normalize(),B===HP)Q[5].setComponents(C+e,n+s,c+h,j+M).normalize();else if(B===vw)Q[5].setComponents(e,s,h,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+B);return this}intersectsObject(A){if(A.boundingSphere!==void 0)A.boundingSphere===null&&A.computeBoundingSphere(),Hw.copy(A.boundingSphere).applyMatrix4(A.matrixWorld);else{let B=A.geometry;B.boundingSphere===null&&B.computeBoundingSphere(),Hw.copy(B.boundingSphere).applyMatrix4(A.matrixWorld)}return this.intersectsSphere(Hw)}intersectsSprite(A){Hw.center.set(0,0,0);let B=ur.distanceTo(A.center);return Hw.radius=.7071067811865476+B,Hw.applyMatrix4(A.matrixWorld),this.intersectsSphere(Hw)}intersectsSphere(A){let B=this.planes,P=A.center,Q=-A.radius;for(let D=0;D<6;D++)if(B[D].distanceToPoint(P)<Q)return!1;return!0}intersectsBox(A){let B=this.planes;for(let P=0;P<6;P++){let Q=B[P];if(LC.x=Q.normal.x>0?A.max.x:A.min.x,LC.y=Q.normal.y>0?A.max.y:A.min.y,LC.z=Q.normal.z>0?A.max.z:A.min.z,Q.distanceToPoint(LC)<0)return!1}return!0}containsPoint(A){let B=this.planes;for(let P=0;P<6;P++)if(B[P].distanceToPoint(A)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},sQ=new ZA,nQ=new YQ,hE=class w{constructor(){this.coordinateSystem=HP}intersectsObject(A,B){if(!B.isArrayCamera||B.cameras.length===0)return!1;for(let P=0;P<B.cameras.length;P++){let Q=B.cameras[P];if(sQ.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),nQ.setFromProjectionMatrix(sQ,Q.coordinateSystem,Q.reversedDepth),nQ.intersectsObject(A))return!0}return!1}intersectsSprite(A,B){if(!B||!B.cameras||B.cameras.length===0)return!1;for(let P=0;P<B.cameras.length;P++){let Q=B.cameras[P];if(sQ.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),nQ.setFromProjectionMatrix(sQ,Q.coordinateSystem,Q.reversedDepth),nQ.intersectsSprite(A))return!0}return!1}intersectsSphere(A,B){if(!B||!B.cameras||B.cameras.length===0)return!1;for(let P=0;P<B.cameras.length;P++){let Q=B.cameras[P];if(sQ.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),nQ.setFromProjectionMatrix(sQ,Q.coordinateSystem,Q.reversedDepth),nQ.intersectsSphere(A))return!0}return!1}intersectsBox(A,B){if(!B||!B.cameras||B.cameras.length===0)return!1;for(let P=0;P<B.cameras.length;P++){let Q=B.cameras[P];if(sQ.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),nQ.setFromProjectionMatrix(sQ,Q.coordinateSystem,Q.reversedDepth),nQ.intersectsBox(A))return!0}return!1}containsPoint(A,B){if(!B||!B.cameras||B.cameras.length===0)return!1;for(let P=0;P<B.cameras.length;P++){let Q=B.cameras[P];if(sQ.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),nQ.setFromProjectionMatrix(sQ,Q.coordinateSystem,Q.reversedDepth),nQ.containsPoint(A))return!0}return!1}clone(){return new w}};function hs(w,A){return w-A}function xr(w,A){return w.z-A.z}function zr(w,A){return A.z-w.z}var xs=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(A,B,P,Q){let D=this.pool,g=this.list;this.index>=D.length&&D.push({start:-1,count:-1,z:-1,index:-1});let E=D[this.index];g.push(E),this.index++,E.start=A,E.count=B,E.z=P,E.index=Q}reset(){this.list.length=0,this.index=0}},aP=new ZA,kr=new YA(1,1,1),qi=new YQ,dr=new hE,yC=new WB,Tw=new LB,Jg=new Y,_i=new Y,pr=new Y,Is=new xs,EP=new zB,WC=[];function vr(w,A,B=0){let P=A.itemSize;if(w.isInterleavedBufferAttribute||w.array.constructor!==A.array.constructor){let Q=w.count;for(let D=0;D<Q;D++)for(let g=0;g<P;g++)A.setComponent(D+B,g,w.getComponent(D,g))}else A.array.set(w.array,B*P);A.needsUpdate=!0}function Uw(w,A){if(w.constructor!==A.constructor){let B=Math.min(w.length,A.length);for(let P=0;P<B;P++)A[P]=w[P]}else{let B=Math.min(w.length,A.length);A.set(new w.constructor(w.buffer,0,B))}}var IE=class extends zB{constructor(A,B,P=B*2,Q){super(new QB,Q),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=A,this._maxVertexCount=B,this._maxIndexCount=P,this._multiDrawCounts=new Int32Array(A),this._multiDrawStarts=new Int32Array(A),this._multiDrawCount=0,this._multiDrawInstances=null,this._matricesTexture=null,this._indirectTexture=null,this._colorsTexture=null,this._initMatricesTexture(),this._initIndirectTexture()}get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}_initMatricesTexture(){let A=Math.sqrt(this._maxInstanceCount*4);A=Math.ceil(A/4)*4,A=Math.max(A,4);let B=new Float32Array(A*A*4),P=new kP(B,A,A,eP,rP);this._matricesTexture=P}_initIndirectTexture(){let A=Math.sqrt(this._maxInstanceCount);A=Math.ceil(A);let B=new Uint32Array(A*A),P=new kP(B,A,A,Fg,aQ);this._indirectTexture=P}_initColorsTexture(){let A=Math.sqrt(this._maxInstanceCount);A=Math.ceil(A);let B=new Float32Array(A*A*4).fill(1),P=new kP(B,A,A,eP,rP);P.colorSpace=oB.workingColorSpace,this._colorsTexture=P}_initializeGeometry(A){let B=this.geometry,P=this._maxVertexCount,Q=this._maxIndexCount;if(this._geometryInitialized===!1){for(let D in A.attributes){let g=A.getAttribute(D),{array:E,itemSize:e,normalized:C}=g,t=new E.constructor(P*e),o=new hB(t,e,C);B.setAttribute(D,o)}if(A.getIndex()!==null){let D=P>65535?new Uint32Array(Q):new Uint16Array(Q);B.setIndex(new hB(D,1))}this._geometryInitialized=!0}}_validateGeometry(A){let B=this.geometry;if(!!A.getIndex()!=!!B.getIndex())throw new Error('THREE.BatchedMesh: All geometries must consistently have "index".');for(let P in B.attributes){if(!A.hasAttribute(P))throw new Error(`THREE.BatchedMesh: Added geometry missing "${P}". All geometries must have consistent attributes.`);let Q=A.getAttribute(P),D=B.getAttribute(P);if(Q.itemSize!==D.itemSize||Q.normalized!==D.normalized)throw new Error("THREE.BatchedMesh: All attributes must have a consistent itemSize and normalized value.")}}validateInstanceId(A){let B=this._instanceInfo;if(A<0||A>=B.length||B[A].active===!1)throw new Error(`THREE.BatchedMesh: Invalid instanceId ${A}. Instance is either out of range or has been deleted.`)}validateGeometryId(A){let B=this._geometryInfo;if(A<0||A>=B.length||B[A].active===!1)throw new Error(`THREE.BatchedMesh: Invalid geometryId ${A}. Geometry is either out of range or has been deleted.`)}setCustomSort(A){return this.customSort=A,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new WB);let A=this.boundingBox,B=this._instanceInfo;A.makeEmpty();for(let P=0,Q=B.length;P<Q;P++){if(B[P].active===!1)continue;let D=B[P].geometryIndex;this.getMatrixAt(P,aP),this.getBoundingBoxAt(D,yC).applyMatrix4(aP),A.union(yC)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new LB);let A=this.boundingSphere,B=this._instanceInfo;A.makeEmpty();for(let P=0,Q=B.length;P<Q;P++){if(B[P].active===!1)continue;let D=B[P].geometryIndex;this.getMatrixAt(P,aP),this.getBoundingSphereAt(D,Tw).applyMatrix4(aP),A.union(Tw)}}addInstance(A){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("THREE.BatchedMesh: Maximum item count reached.");let P={visible:!0,active:!0,geometryIndex:A},Q=null;this._availableInstanceIds.length>0?(this._availableInstanceIds.sort(hs),Q=this._availableInstanceIds.shift(),this._instanceInfo[Q]=P):(Q=this._instanceInfo.length,this._instanceInfo.push(P));let D=this._matricesTexture;aP.identity().toArray(D.image.data,Q*16),D.needsUpdate=!0;let g=this._colorsTexture;return g&&(kr.toArray(g.image.data,Q*4),g.needsUpdate=!0),this._visibilityChanged=!0,Q}addGeometry(A,B=-1,P=-1){this._initializeGeometry(A),this._validateGeometry(A);let Q={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},D=this._geometryInfo;Q.vertexStart=this._nextVertexStart,Q.reservedVertexCount=B===-1?A.getAttribute("position").count:B;let g=A.getIndex();if(g!==null&&(Q.indexStart=this._nextIndexStart,Q.reservedIndexCount=P===-1?g.count:P),Q.indexStart!==-1&&Q.indexStart+Q.reservedIndexCount>this._maxIndexCount||Q.vertexStart+Q.reservedVertexCount>this._maxVertexCount)throw new Error("THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.");let e;return this._availableGeometryIds.length>0?(this._availableGeometryIds.sort(hs),e=this._availableGeometryIds.shift(),D[e]=Q):(e=this._geometryCount,this._geometryCount++,D.push(Q)),this.setGeometryAt(e,A),this._nextIndexStart=Q.indexStart+Q.reservedIndexCount,this._nextVertexStart=Q.vertexStart+Q.reservedVertexCount,e}setGeometryAt(A,B){if(A>=this._geometryCount)throw new Error("THREE.BatchedMesh: Maximum geometry count reached.");this._validateGeometry(B);let P=this.geometry,Q=P.getIndex()!==null,D=P.getIndex(),g=B.getIndex(),E=this._geometryInfo[A];if(Q&&g.count>E.reservedIndexCount||B.attributes.position.count>E.reservedVertexCount)throw new Error("THREE.BatchedMesh: Reserved space not large enough for provided geometry.");let e=E.vertexStart,C=E.reservedVertexCount;E.vertexCount=B.getAttribute("position").count;for(let t in P.attributes){let o=B.getAttribute(t),s=P.getAttribute(t);vr(o,s,e);let n=o.itemSize;for(let i=o.count,I=C;i<I;i++){let h=e+i;for(let c=0;c<n;c++)s.setComponent(h,c,0)}s.needsUpdate=!0,s.addUpdateRange(e*n,C*n)}if(Q){let t=E.indexStart,o=E.reservedIndexCount;E.indexCount=B.getIndex().count;for(let s=0;s<g.count;s++)D.setX(t+s,e+g.getX(s));for(let s=g.count,n=o;s<n;s++)D.setX(t+s,e);D.needsUpdate=!0,D.addUpdateRange(t,E.reservedIndexCount)}return E.start=Q?E.indexStart:E.vertexStart,E.count=Q?E.indexCount:E.vertexCount,E.boundingBox=null,B.boundingBox!==null&&(E.boundingBox=B.boundingBox.clone()),E.boundingSphere=null,B.boundingSphere!==null&&(E.boundingSphere=B.boundingSphere.clone()),this._visibilityChanged=!0,A}deleteGeometry(A){let B=this._geometryInfo;if(A>=B.length||B[A].active===!1)return this;let P=this._instanceInfo;for(let Q=0,D=P.length;Q<D;Q++)P[Q].active&&P[Q].geometryIndex===A&&this.deleteInstance(Q);return B[A].active=!1,this._availableGeometryIds.push(A),this._visibilityChanged=!0,this}deleteInstance(A){return this.validateInstanceId(A),this._instanceInfo[A].active=!1,this._availableInstanceIds.push(A),this._visibilityChanged=!0,this}optimize(){let A=0,B=0,P=this._geometryInfo,Q=P.map((g,E)=>E).sort((g,E)=>P[g].vertexStart-P[E].vertexStart),D=this.geometry;for(let g=0,E=P.length;g<E;g++){let e=Q[g],C=P[e];if(C.active!==!1){if(D.index!==null){if(C.indexStart!==B){let{indexStart:t,vertexStart:o,reservedIndexCount:s}=C,n=D.index,i=n.array,I=A-o;for(let h=t;h<t+s;h++)i[h]=i[h]+I;n.array.copyWithin(B,t,t+s),n.addUpdateRange(B,s),C.indexStart=B}B+=C.reservedIndexCount}if(C.vertexStart!==A){let{vertexStart:t,reservedVertexCount:o}=C,s=D.attributes;for(let n in s){let i=s[n],{array:I,itemSize:h}=i;I.copyWithin(A*h,t*h,(t+o)*h),i.addUpdateRange(A*h,o*h)}C.vertexStart=A}A+=C.reservedVertexCount,C.start=D.index?C.indexStart:C.vertexStart,this._nextIndexStart=D.index?C.indexStart+C.reservedIndexCount:0,this._nextVertexStart=C.vertexStart+C.reservedVertexCount}}return this}getBoundingBoxAt(A,B){if(A>=this._geometryCount)return null;let P=this.geometry,Q=this._geometryInfo[A];if(Q.boundingBox===null){let D=new WB,g=P.index,E=P.attributes.position;for(let e=Q.start,C=Q.start+Q.count;e<C;e++){let t=e;g&&(t=g.getX(t)),D.expandByPoint(Jg.fromBufferAttribute(E,t))}Q.boundingBox=D}return B.copy(Q.boundingBox),B}getBoundingSphereAt(A,B){if(A>=this._geometryCount)return null;let P=this.geometry,Q=this._geometryInfo[A];if(Q.boundingSphere===null){let D=new LB;this.getBoundingBoxAt(A,yC),yC.getCenter(D.center);let g=P.index,E=P.attributes.position,e=0;for(let C=Q.start,t=Q.start+Q.count;C<t;C++){let o=C;g&&(o=g.getX(o)),Jg.fromBufferAttribute(E,o),e=Math.max(e,D.center.distanceToSquared(Jg))}D.radius=Math.sqrt(e),Q.boundingSphere=D}return B.copy(Q.boundingSphere),B}setMatrixAt(A,B){this.validateInstanceId(A);let P=this._matricesTexture,Q=this._matricesTexture.image.data;return B.toArray(Q,A*16),P.needsUpdate=!0,this}getMatrixAt(A,B){return this.validateInstanceId(A),B.fromArray(this._matricesTexture.image.data,A*16)}setColorAt(A,B){return this.validateInstanceId(A),this._colorsTexture===null&&this._initColorsTexture(),B.toArray(this._colorsTexture.image.data,A*4),this._colorsTexture.needsUpdate=!0,this}getColorAt(A,B){return this.validateInstanceId(A),B.fromArray(this._colorsTexture.image.data,A*4)}setVisibleAt(A,B){return this.validateInstanceId(A),this._instanceInfo[A].visible===B?this:(this._instanceInfo[A].visible=B,this._visibilityChanged=!0,this)}getVisibleAt(A){return this.validateInstanceId(A),this._instanceInfo[A].visible}setGeometryIdAt(A,B){return this.validateInstanceId(A),this.validateGeometryId(B),this._instanceInfo[A].geometryIndex=B,this}getGeometryIdAt(A){return this.validateInstanceId(A),this._instanceInfo[A].geometryIndex}getGeometryRangeAt(A,B={}){this.validateGeometryId(A);let P=this._geometryInfo[A];return B.vertexStart=P.vertexStart,B.vertexCount=P.vertexCount,B.reservedVertexCount=P.reservedVertexCount,B.indexStart=P.indexStart,B.indexCount=P.indexCount,B.reservedIndexCount=P.reservedIndexCount,B.start=P.start,B.count=P.count,B}setInstanceCount(A){let B=this._availableInstanceIds,P=this._instanceInfo;for(B.sort(hs);B[B.length-1]===P.length-1;)P.pop(),B.pop();if(A<P.length)throw new Error(`BatchedMesh: Instance ids outside the range ${A} are being used. Cannot shrink instance count.`);let Q=new Int32Array(A),D=new Int32Array(A);Uw(this._multiDrawCounts,Q),Uw(this._multiDrawStarts,D),this._multiDrawCounts=Q,this._multiDrawStarts=D,this._maxInstanceCount=A;let g=this._indirectTexture,E=this._matricesTexture,e=this._colorsTexture;g.dispose(),this._initIndirectTexture(),Uw(g.image.data,this._indirectTexture.image.data),E.dispose(),this._initMatricesTexture(),Uw(E.image.data,this._matricesTexture.image.data),e&&(e.dispose(),this._initColorsTexture(),Uw(e.image.data,this._colorsTexture.image.data))}setGeometrySize(A,B){let P=[...this._geometryInfo].filter(E=>E.active);if(Math.max(...P.map(E=>E.vertexStart+E.reservedVertexCount))>A)throw new Error(`BatchedMesh: Geometry vertex values are being used outside the range ${B}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...P.map(e=>e.indexStart+e.reservedIndexCount))>B)throw new Error(`BatchedMesh: Geometry index values are being used outside the range ${B}. Cannot shrink further.`);let D=this.geometry;D.dispose(),this._maxVertexCount=A,this._maxIndexCount=B,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new QB,this._initializeGeometry(D));let g=this.geometry;D.index&&Uw(D.index.array,g.index.array);for(let E in D.attributes)Uw(D.attributes[E].array,g.attributes[E].array)}raycast(A,B){let P=this._instanceInfo,Q=this._geometryInfo,D=this.matrixWorld,g=this.geometry;EP.material=this.material,EP.geometry.index=g.index,EP.geometry.attributes=g.attributes,EP.geometry.boundingBox===null&&(EP.geometry.boundingBox=new WB),EP.geometry.boundingSphere===null&&(EP.geometry.boundingSphere=new LB);for(let E=0,e=P.length;E<e;E++){if(!P[E].visible||!P[E].active)continue;let C=P[E].geometryIndex,t=Q[C];EP.geometry.setDrawRange(t.start,t.count),this.getMatrixAt(E,EP.matrixWorld).premultiply(D),this.getBoundingBoxAt(C,EP.geometry.boundingBox),this.getBoundingSphereAt(C,EP.geometry.boundingSphere),EP.raycast(A,WC);for(let o=0,s=WC.length;o<s;o++){let n=WC[o];n.object=this,n.batchId=E,B.push(n)}WC.length=0}EP.material=null,EP.geometry.index=null,EP.geometry.attributes={},EP.geometry.setDrawRange(0,1/0)}copy(A){return super.copy(A),this.geometry=A.geometry.clone(),this.perObjectFrustumCulled=A.perObjectFrustumCulled,this.sortObjects=A.sortObjects,this.boundingBox=A.boundingBox!==null?A.boundingBox.clone():null,this.boundingSphere=A.boundingSphere!==null?A.boundingSphere.clone():null,this._geometryInfo=A._geometryInfo.map(B=>({...B,boundingBox:B.boundingBox!==null?B.boundingBox.clone():null,boundingSphere:B.boundingSphere!==null?B.boundingSphere.clone():null})),this._instanceInfo=A._instanceInfo.map(B=>({...B})),this._availableInstanceIds=A._availableInstanceIds.slice(),this._availableGeometryIds=A._availableGeometryIds.slice(),this._nextIndexStart=A._nextIndexStart,this._nextVertexStart=A._nextVertexStart,this._geometryCount=A._geometryCount,this._maxInstanceCount=A._maxInstanceCount,this._maxVertexCount=A._maxVertexCount,this._maxIndexCount=A._maxIndexCount,this._geometryInitialized=A._geometryInitialized,this._multiDrawCounts=A._multiDrawCounts.slice(),this._multiDrawStarts=A._multiDrawStarts.slice(),this._indirectTexture=A._indirectTexture.clone(),this._indirectTexture.image.data=this._indirectTexture.image.data.slice(),this._matricesTexture=A._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),this._colorsTexture!==null&&(this._colorsTexture=A._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()),this}dispose(){this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null)}onBeforeRender(A,B,P,Q,D){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let g=Q.getIndex(),E=g===null?1:g.array.BYTES_PER_ELEMENT,e=this._instanceInfo,C=this._multiDrawStarts,t=this._multiDrawCounts,o=this._geometryInfo,s=this.perObjectFrustumCulled,n=this._indirectTexture,i=n.image.data,I=P.isArrayCamera?dr:qi;s&&!P.isArrayCamera&&(aP.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse).multiply(this.matrixWorld),qi.setFromProjectionMatrix(aP,P.coordinateSystem,P.reversedDepth));let h=0;if(this.sortObjects){aP.copy(this.matrixWorld).invert(),Jg.setFromMatrixPosition(P.matrixWorld).applyMatrix4(aP),_i.set(0,0,-1).transformDirection(P.matrixWorld).transformDirection(aP);for(let F=0,M=e.length;F<M;F++)if(e[F].visible&&e[F].active){let j=e[F].geometryIndex;this.getMatrixAt(F,aP),this.getBoundingSphereAt(j,Tw).applyMatrix4(aP);let U=!1;if(s&&(U=!I.intersectsSphere(Tw,P)),!U){let d=o[j],p=pr.subVectors(Tw.center,Jg).dot(_i);Is.push(d.start,d.count,p,F)}}let c=Is.list,r=this.customSort;r===null?c.sort(D.transparent?zr:xr):r.call(this,c,P);for(let F=0,M=c.length;F<M;F++){let j=c[F];C[h]=j.start*E,t[h]=j.count,i[h]=j.index,h++}Is.reset()}else for(let c=0,r=e.length;c<r;c++)if(e[c].visible&&e[c].active){let F=e[c].geometryIndex,M=!1;if(s&&(this.getMatrixAt(c,aP),this.getBoundingSphereAt(F,Tw).applyMatrix4(aP),M=!I.intersectsSphere(Tw,P)),!M){let j=o[F];C[h]=j.start*E,t[h]=j.count,i[h]=c,h++}}n.needsUpdate=!0,this._multiDrawCount=h,this._visibilityChanged=!1}onBeforeShadow(A,B,P,Q,D,g){this.onBeforeRender(A,null,Q,D,g)}},AP=class extends mB{constructor(A){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new YA(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(A)}copy(A){return super.copy(A),this.color.copy(A.color),this.map=A.map,this.linewidth=A.linewidth,this.linecap=A.linecap,this.linejoin=A.linejoin,this.fog=A.fog,this}},rt=new Y,Ft=new Y,$i=new ZA,Xg=new pQ,mC=new LB,rs=new Y,A8=new Y,DQ=class extends cB{constructor(A=new QB,B=new AP){super(),this.isLine=!0,this.type="Line",this.geometry=A,this.material=B,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(A,B){return super.copy(A,B),this.material=Array.isArray(A.material)?A.material.slice():A.material,this.geometry=A.geometry,this}computeLineDistances(){let A=this.geometry;if(A.index===null){let B=A.attributes.position,P=[0];for(let Q=1,D=B.count;Q<D;Q++)rt.fromBufferAttribute(B,Q-1),Ft.fromBufferAttribute(B,Q),P[Q]=P[Q-1],P[Q]+=rt.distanceTo(Ft);A.setAttribute("lineDistance",new yA(P,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(A,B){let P=this.geometry,Q=this.matrixWorld,D=A.params.Line.threshold,g=P.drawRange;if(P.boundingSphere===null&&P.computeBoundingSphere(),mC.copy(P.boundingSphere),mC.applyMatrix4(Q),mC.radius+=D,A.ray.intersectsSphere(mC)===!1)return;$i.copy(Q).invert(),Xg.copy(A.ray).applyMatrix4($i);let E=D/((this.scale.x+this.scale.y+this.scale.z)/3),e=E*E,C=this.isLineSegments?2:1,t=P.index,s=P.attributes.position;if(t!==null){let n=Math.max(0,g.start),i=Math.min(t.count,g.start+g.count);for(let I=n,h=i-1;I<h;I+=C){let c=t.getX(I),r=t.getX(I+1),F=bC(this,A,Xg,e,c,r,I);F&&B.push(F)}if(this.isLineLoop){let I=t.getX(i-1),h=t.getX(n),c=bC(this,A,Xg,e,I,h,i-1);c&&B.push(c)}}else{let n=Math.max(0,g.start),i=Math.min(s.count,g.start+g.count);for(let I=n,h=i-1;I<h;I+=C){let c=bC(this,A,Xg,e,I,I+1,I);c&&B.push(c)}if(this.isLineLoop){let I=bC(this,A,Xg,e,i-1,n,i-1);I&&B.push(I)}}}updateMorphTargets(){let B=this.geometry.morphAttributes,P=Object.keys(B);if(P.length>0){let Q=B[P[0]];if(Q!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let D=0,g=Q.length;D<g;D++){let E=Q[D].name||String(D);this.morphTargetInfluences.push(0),this.morphTargetDictionary[E]=D}}}}};function bC(w,A,B,P,Q,D,g){let E=w.geometry.attributes.position;if(rt.fromBufferAttribute(E,Q),Ft.fromBufferAttribute(E,D),B.distanceSqToSegment(rt,Ft,rs,A8)>P)return;rs.applyMatrix4(w.matrixWorld);let C=A.ray.origin.distanceTo(rs);if(!(C<A.near||C>A.far))return{distance:C,point:A8.clone().applyMatrix4(w.matrixWorld),index:g,face:null,faceIndex:null,barycoord:null,object:w}}var B8=new Y,P8=new Y,vP=class extends DQ{constructor(A,B){super(A,B),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let A=this.geometry;if(A.index===null){let B=A.attributes.position,P=[];for(let Q=0,D=B.count;Q<D;Q+=2)B8.fromBufferAttribute(B,Q),P8.fromBufferAttribute(B,Q+1),P[Q]=Q===0?0:P[Q-1],P[Q+1]=P[Q]+B8.distanceTo(P8);A.setAttribute("lineDistance",new yA(P,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},rE=class extends DQ{constructor(A,B){super(A,B),this.isLineLoop=!0,this.type="LineLoop"}},XD=class extends mB{constructor(A){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new YA(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(A)}copy(A){return super.copy(A),this.color.copy(A.color),this.map=A.map,this.alphaMap=A.alphaMap,this.size=A.size,this.sizeAttenuation=A.sizeAttenuation,this.fog=A.fog,this}},Q8=new ZA,zs=new pQ,KC=new LB,JC=new Y,FE=class extends cB{constructor(A=new QB,B=new XD){super(),this.isPoints=!0,this.type="Points",this.geometry=A,this.material=B,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(A,B){return super.copy(A,B),this.material=Array.isArray(A.material)?A.material.slice():A.material,this.geometry=A.geometry,this}raycast(A,B){let P=this.geometry,Q=this.matrixWorld,D=A.params.Points.threshold,g=P.drawRange;if(P.boundingSphere===null&&P.computeBoundingSphere(),KC.copy(P.boundingSphere),KC.applyMatrix4(Q),KC.radius+=D,A.ray.intersectsSphere(KC)===!1)return;Q8.copy(Q).invert(),zs.copy(A.ray).applyMatrix4(Q8);let E=D/((this.scale.x+this.scale.y+this.scale.z)/3),e=E*E,C=P.index,o=P.attributes.position;if(C!==null){let s=Math.max(0,g.start),n=Math.min(C.count,g.start+g.count);for(let i=s,I=n;i<I;i++){let h=C.getX(i);JC.fromBufferAttribute(o,h),w8(JC,h,e,Q,A,B,this)}}else{let s=Math.max(0,g.start),n=Math.min(o.count,g.start+g.count);for(let i=s,I=n;i<I;i++)JC.fromBufferAttribute(o,i),w8(JC,i,e,Q,A,B,this)}}updateMorphTargets(){let B=this.geometry.morphAttributes,P=Object.keys(B);if(P.length>0){let Q=B[P[0]];if(Q!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let D=0,g=Q.length;D<g;D++){let E=Q[D].name||String(D);this.morphTargetInfluences.push(0),this.morphTargetDictionary[E]=D}}}}};function w8(w,A,B,P,Q,D,g){let E=zs.distanceSqToPoint(w);if(E<B){let e=new Y;zs.closestPointToPoint(w,e),e.applyMatrix4(P);let C=Q.ray.origin.distanceTo(e);if(C<Q.near||C>Q.far)return;D.push({distance:C,distanceToRay:Math.sqrt(E),point:e,index:A,face:null,faceIndex:null,barycoord:null,object:g})}}var ME=class extends xB{constructor(A,B,P,Q,D=OB,g=OB,E,e,C){super(A,B,P,Q,D,g,E,e,C),this.isVideoTexture=!0,this.generateMipmaps=!1,this._requestVideoFrameCallbackId=0;let t=this;function o(){t.needsUpdate=!0,t._requestVideoFrameCallbackId=A.requestVideoFrameCallback(o)}"requestVideoFrameCallback"in A&&(this._requestVideoFrameCallbackId=A.requestVideoFrameCallback(o))}clone(){return new this.constructor(this.image).copy(this)}update(){let A=this.image;"requestVideoFrameCallback"in A===!1&&A.readyState>=A.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}dispose(){this._requestVideoFrameCallbackId!==0&&this.source.data.cancelVideoFrameCallback(this._requestVideoFrameCallbackId),super.dispose()}},Mt=class extends ME{constructor(A,B,P,Q,D,g,E,e){super({},A,B,P,Q,D,g,E,e),this.isVideoFrameTexture=!0}update(){}clone(){return new this.constructor().copy(this)}setFrame(A){this.image=A,this.needsUpdate=!0}},at=class extends xB{constructor(A,B){super({width:A,height:B}),this.isFramebufferTexture=!0,this.magFilter=$B,this.minFilter=$B,this.generateMipmaps=!1,this.needsUpdate=!0}},Ww=class extends xB{constructor(A,B,P,Q,D,g,E,e,C,t,o,s){super(null,g,E,e,C,t,Q,D,o,s),this.isCompressedTexture=!0,this.image={width:B,height:P},this.mipmaps=A,this.flipY=!1,this.generateMipmaps=!1}},ft=class extends Ww{constructor(A,B,P,Q,D,g){super(A,B,P,D,g),this.isCompressedArrayTexture=!0,this.image.depth=Q,this.wrapR=IP,this.layerUpdates=new Set}addLayerUpdate(A){this.layerUpdates.add(A)}clearLayerUpdates(){this.layerUpdates.clear()}},Ht=class extends Ww{constructor(A,B,P){super(void 0,A[0].width,A[0].height,B,P,MQ),this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=A}},Tt=class extends xB{constructor(A,B,P,Q,D,g,E,e,C){super(A,B,P,Q,D,g,E,e,C),this.isCanvasTexture=!0,this.needsUpdate=!0}},VD=class extends xB{constructor(A,B,P=aQ,Q,D,g,E=$B,e=$B,C,t=pw,o=1){if(t!==pw&&t!==AD)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let s={width:A,height:B,depth:o};super(s,Q,D,g,E,e,t,P,C),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(A){return super.copy(A),this.source=new PQ(Object.assign({},A.image)),this.compareFunction=A.compareFunction,this}toJSON(A){let B=super.toJSON(A);return this.compareFunction!==null&&(B.compareFunction=this.compareFunction),B}},ZD=class extends xB{constructor(A=null){super(),this.sourceTexture=A,this.isExternalTexture=!0}copy(A){return super.copy(A),this.sourceTexture=A.sourceTexture,this}},aE=class w extends QB{constructor(A=1,B=1,P=4,Q=8,D=1){super(),this.type="CapsuleGeometry",this.parameters={radius:A,height:B,capSegments:P,radialSegments:Q,heightSegments:D},B=Math.max(0,B),P=Math.max(1,Math.floor(P)),Q=Math.max(3,Math.floor(Q)),D=Math.max(1,Math.floor(D));let g=[],E=[],e=[],C=[],t=B/2,o=Math.PI/2*A,s=B,n=2*o+s,i=P*2+D,I=Q+1,h=new Y,c=new Y;for(let r=0;r<=i;r++){let F=0,M=0,j=0,U=0;if(r<=P){let f=r/P,a=f*Math.PI/2;M=-t-A*Math.cos(a),j=A*Math.sin(a),U=-A*Math.cos(a),F=f*o}else if(r<=P+D){let f=(r-P)/D;M=-t+f*B,j=A,U=0,F=o+f*s}else{let f=(r-P-D)/P,a=f*Math.PI/2;M=t+A*Math.sin(a),j=A*Math.cos(a),U=A*Math.sin(a),F=o+s+f*o}let d=Math.max(0,Math.min(1,F/n)),p=0;r===0?p=.5/Q:r===i&&(p=-.5/Q);for(let f=0;f<=Q;f++){let a=f/Q,k=a*Math.PI*2,O=Math.sin(k),V=Math.cos(k);c.x=-j*V,c.y=M,c.z=j*O,E.push(c.x,c.y,c.z),h.set(-j*V,U,j*O),h.normalize(),e.push(h.x,h.y,h.z),C.push(a+p,d)}if(r>0){let f=(r-1)*I;for(let a=0;a<Q;a++){let k=f+a,O=f+a+1,V=r*I+a,Z=r*I+a+1;g.push(k,O,V),g.push(O,Z,V)}}}this.setIndex(g),this.setAttribute("position",new yA(E,3)),this.setAttribute("normal",new yA(e,3)),this.setAttribute("uv",new yA(C,2))}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}static fromJSON(A){return new w(A.radius,A.height,A.capSegments,A.radialSegments,A.heightSegments)}},fE=class w extends QB{constructor(A=1,B=32,P=0,Q=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:A,segments:B,thetaStart:P,thetaLength:Q},B=Math.max(3,B);let D=[],g=[],E=[],e=[],C=new Y,t=new HA;g.push(0,0,0),E.push(0,0,1),e.push(.5,.5);for(let o=0,s=3;o<=B;o++,s+=3){let n=P+o/B*Q;C.x=A*Math.cos(n),C.y=A*Math.sin(n),g.push(C.x,C.y,C.z),E.push(0,0,1),t.x=(g[s]/A+1)/2,t.y=(g[s+1]/A+1)/2,e.push(t.x,t.y)}for(let o=1;o<=B;o++)D.push(o,o+1,0);this.setIndex(D),this.setAttribute("position",new yA(g,3)),this.setAttribute("normal",new yA(E,3)),this.setAttribute("uv",new yA(e,2))}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}static fromJSON(A){return new w(A.radius,A.segments,A.thetaStart,A.thetaLength)}},qD=class w extends QB{constructor(A=1,B=1,P=1,Q=32,D=1,g=!1,E=0,e=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:A,radiusBottom:B,height:P,radialSegments:Q,heightSegments:D,openEnded:g,thetaStart:E,thetaLength:e};let C=this;Q=Math.floor(Q),D=Math.floor(D);let t=[],o=[],s=[],n=[],i=0,I=[],h=P/2,c=0;r(),g===!1&&(A>0&&F(!0),B>0&&F(!1)),this.setIndex(t),this.setAttribute("position",new yA(o,3)),this.setAttribute("normal",new yA(s,3)),this.setAttribute("uv",new yA(n,2));function r(){let M=new Y,j=new Y,U=0,d=(B-A)/P;for(let p=0;p<=D;p++){let f=[],a=p/D,k=a*(B-A)+A;for(let O=0;O<=Q;O++){let V=O/Q,Z=V*e+E,PA=Math.sin(Z),T=Math.cos(Z);j.x=k*PA,j.y=-a*P+h,j.z=k*T,o.push(j.x,j.y,j.z),M.set(PA,d,T).normalize(),s.push(M.x,M.y,M.z),n.push(V,1-a),f.push(i++)}I.push(f)}for(let p=0;p<Q;p++)for(let f=0;f<D;f++){let a=I[f][p],k=I[f+1][p],O=I[f+1][p+1],V=I[f][p+1];(A>0||f!==0)&&(t.push(a,k,V),U+=3),(B>0||f!==D-1)&&(t.push(k,O,V),U+=3)}C.addGroup(c,U,0),c+=U}function F(M){let j=i,U=new HA,d=new Y,p=0,f=M===!0?A:B,a=M===!0?1:-1;for(let O=1;O<=Q;O++)o.push(0,h*a,0),s.push(0,a,0),n.push(.5,.5),i++;let k=i;for(let O=0;O<=Q;O++){let Z=O/Q*e+E,PA=Math.cos(Z),T=Math.sin(Z);d.x=f*T,d.y=h*a,d.z=f*PA,o.push(d.x,d.y,d.z),s.push(0,a,0),U.x=PA*.5+.5,U.y=T*.5*a+.5,n.push(U.x,U.y),i++}for(let O=0;O<Q;O++){let V=j+O,Z=k+O;M===!0?t.push(Z,Z+1,V):t.push(Z+1,Z,V),p+=3}C.addGroup(c,p,M===!0?1:2),c+=p}}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}static fromJSON(A){return new w(A.radiusTop,A.radiusBottom,A.height,A.radialSegments,A.heightSegments,A.openEnded,A.thetaStart,A.thetaLength)}},_D=class w extends qD{constructor(A=1,B=1,P=32,Q=1,D=!1,g=0,E=Math.PI*2){super(0,A,B,P,Q,D,g,E),this.type="ConeGeometry",this.parameters={radius:A,height:B,radialSegments:P,heightSegments:Q,openEnded:D,thetaStart:g,thetaLength:E}}static fromJSON(A){return new w(A.radius,A.height,A.radialSegments,A.heightSegments,A.openEnded,A.thetaStart,A.thetaLength)}},GQ=class w extends QB{constructor(A=[],B=[],P=1,Q=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:A,indices:B,radius:P,detail:Q};let D=[],g=[];E(Q),C(P),t(),this.setAttribute("position",new yA(D,3)),this.setAttribute("normal",new yA(D.slice(),3)),this.setAttribute("uv",new yA(g,2)),Q===0?this.computeVertexNormals():this.normalizeNormals();function E(r){let F=new Y,M=new Y,j=new Y;for(let U=0;U<B.length;U+=3)n(B[U+0],F),n(B[U+1],M),n(B[U+2],j),e(F,M,j,r)}function e(r,F,M,j){let U=j+1,d=[];for(let p=0;p<=U;p++){d[p]=[];let f=r.clone().lerp(M,p/U),a=F.clone().lerp(M,p/U),k=U-p;for(let O=0;O<=k;O++)O===0&&p===U?d[p][O]=f:d[p][O]=f.clone().lerp(a,O/k)}for(let p=0;p<U;p++)for(let f=0;f<2*(U-p)-1;f++){let a=Math.floor(f/2);f%2===0?(s(d[p][a+1]),s(d[p+1][a]),s(d[p][a])):(s(d[p][a+1]),s(d[p+1][a+1]),s(d[p+1][a]))}}function C(r){let F=new Y;for(let M=0;M<D.length;M+=3)F.x=D[M+0],F.y=D[M+1],F.z=D[M+2],F.normalize().multiplyScalar(r),D[M+0]=F.x,D[M+1]=F.y,D[M+2]=F.z}function t(){let r=new Y;for(let F=0;F<D.length;F+=3){r.x=D[F+0],r.y=D[F+1],r.z=D[F+2];let M=h(r)/2/Math.PI+.5,j=c(r)/Math.PI+.5;g.push(M,1-j)}i(),o()}function o(){for(let r=0;r<g.length;r+=6){let F=g[r+0],M=g[r+2],j=g[r+4],U=Math.max(F,M,j),d=Math.min(F,M,j);U>.9&&d<.1&&(F<.2&&(g[r+0]+=1),M<.2&&(g[r+2]+=1),j<.2&&(g[r+4]+=1))}}function s(r){D.push(r.x,r.y,r.z)}function n(r,F){let M=r*3;F.x=A[M+0],F.y=A[M+1],F.z=A[M+2]}function i(){let r=new Y,F=new Y,M=new Y,j=new Y,U=new HA,d=new HA,p=new HA;for(let f=0,a=0;f<D.length;f+=9,a+=6){r.set(D[f+0],D[f+1],D[f+2]),F.set(D[f+3],D[f+4],D[f+5]),M.set(D[f+6],D[f+7],D[f+8]),U.set(g[a+0],g[a+1]),d.set(g[a+2],g[a+3]),p.set(g[a+4],g[a+5]),j.copy(r).add(F).add(M).divideScalar(3);let k=h(j);I(U,a+0,r,k),I(d,a+2,F,k),I(p,a+4,M,k)}}function I(r,F,M,j){j<0&&r.x===1&&(g[F]=r.x-1),M.x===0&&M.z===0&&(g[F]=j/2/Math.PI+.5)}function h(r){return Math.atan2(r.z,-r.x)}function c(r){return Math.atan2(-r.y,Math.sqrt(r.x*r.x+r.z*r.z))}}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}static fromJSON(A){return new w(A.vertices,A.indices,A.radius,A.details)}},HE=class w extends GQ{constructor(A=1,B=0){let P=(1+Math.sqrt(5))/2,Q=1/P,D=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-Q,-P,0,-Q,P,0,Q,-P,0,Q,P,-Q,-P,0,-Q,P,0,Q,-P,0,Q,P,0,-P,0,-Q,P,0,-Q,-P,0,Q,P,0,Q],g=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(D,g,A,B),this.type="DodecahedronGeometry",this.parameters={radius:A,detail:B}}static fromJSON(A){return new w(A.radius,A.detail)}},XC=new Y,VC=new Y,Fs=new Y,ZC=new BQ,TE=class extends QB{constructor(A=null,B=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:A,thresholdAngle:B},A!==null){let Q=Math.pow(10,4),D=Math.cos(dw*B),g=A.getIndex(),E=A.getAttribute("position"),e=g?g.count:E.count,C=[0,0,0],t=["a","b","c"],o=new Array(3),s={},n=[];for(let i=0;i<e;i+=3){g?(C[0]=g.getX(i),C[1]=g.getX(i+1),C[2]=g.getX(i+2)):(C[0]=i,C[1]=i+1,C[2]=i+2);let{a:I,b:h,c}=ZC;if(I.fromBufferAttribute(E,C[0]),h.fromBufferAttribute(E,C[1]),c.fromBufferAttribute(E,C[2]),ZC.getNormal(Fs),o[0]=`${Math.round(I.x*Q)},${Math.round(I.y*Q)},${Math.round(I.z*Q)}`,o[1]=`${Math.round(h.x*Q)},${Math.round(h.y*Q)},${Math.round(h.z*Q)}`,o[2]=`${Math.round(c.x*Q)},${Math.round(c.y*Q)},${Math.round(c.z*Q)}`,!(o[0]===o[1]||o[1]===o[2]||o[2]===o[0]))for(let r=0;r<3;r++){let F=(r+1)%3,M=o[r],j=o[F],U=ZC[t[r]],d=ZC[t[F]],p=`${M}_${j}`,f=`${j}_${M}`;f in s&&s[f]?(Fs.dot(s[f].normal)<=D&&(n.push(U.x,U.y,U.z),n.push(d.x,d.y,d.z)),s[f]=null):p in s||(s[p]={index0:C[r],index1:C[F],normal:Fs.clone()})}}for(let i in s)if(s[i]){let{index0:I,index1:h}=s[i];XC.fromBufferAttribute(E,I),VC.fromBufferAttribute(E,h),n.push(XC.x,XC.y,XC.z),n.push(VC.x,VC.y,VC.z)}this.setAttribute("position",new yA(n,3))}}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}},UP=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(A,B){let P=this.getUtoTmapping(A);return this.getPoint(P,B)}getPoints(A=5){let B=[];for(let P=0;P<=A;P++)B.push(this.getPoint(P/A));return B}getSpacedPoints(A=5){let B=[];for(let P=0;P<=A;P++)B.push(this.getPointAt(P/A));return B}getLength(){let A=this.getLengths();return A[A.length-1]}getLengths(A=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===A+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let B=[],P,Q=this.getPoint(0),D=0;B.push(0);for(let g=1;g<=A;g++)P=this.getPoint(g/A),D+=P.distanceTo(Q),B.push(D),Q=P;return this.cacheArcLengths=B,B}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(A,B=null){let P=this.getLengths(),Q=0,D=P.length,g;B?g=B:g=A*P[D-1];let E=0,e=D-1,C;for(;E<=e;)if(Q=Math.floor(E+(e-E)/2),C=P[Q]-g,C<0)E=Q+1;else if(C>0)e=Q-1;else{e=Q;break}if(Q=e,P[Q]===g)return Q/(D-1);let t=P[Q],s=P[Q+1]-t,n=(g-t)/s;return(Q+n)/(D-1)}getTangent(A,B){let Q=A-1e-4,D=A+1e-4;Q<0&&(Q=0),D>1&&(D=1);let g=this.getPoint(Q),E=this.getPoint(D),e=B||(g.isVector2?new HA:new Y);return e.copy(E).sub(g).normalize(),e}getTangentAt(A,B){let P=this.getUtoTmapping(A);return this.getTangent(P,B)}computeFrenetFrames(A,B=!1){let P=new Y,Q=[],D=[],g=[],E=new Y,e=new ZA;for(let n=0;n<=A;n++){let i=n/A;Q[n]=this.getTangentAt(i,new Y)}D[0]=new Y,g[0]=new Y;let C=Number.MAX_VALUE,t=Math.abs(Q[0].x),o=Math.abs(Q[0].y),s=Math.abs(Q[0].z);t<=C&&(C=t,P.set(1,0,0)),o<=C&&(C=o,P.set(0,1,0)),s<=C&&P.set(0,0,1),E.crossVectors(Q[0],P).normalize(),D[0].crossVectors(Q[0],E),g[0].crossVectors(Q[0],D[0]);for(let n=1;n<=A;n++){if(D[n]=D[n-1].clone(),g[n]=g[n-1].clone(),E.crossVectors(Q[n-1],Q[n]),E.length()>Number.EPSILON){E.normalize();let i=Math.acos(_A(Q[n-1].dot(Q[n]),-1,1));D[n].applyMatrix4(e.makeRotationAxis(E,i))}g[n].crossVectors(Q[n],D[n])}if(B===!0){let n=Math.acos(_A(D[0].dot(D[A]),-1,1));n/=A,Q[0].dot(E.crossVectors(D[0],D[A]))>0&&(n=-n);for(let i=1;i<=A;i++)D[i].applyMatrix4(e.makeRotationAxis(Q[i],n*i)),g[i].crossVectors(Q[i],D[i])}return{tangents:Q,normals:D,binormals:g}}clone(){return new this.constructor().copy(this)}copy(A){return this.arcLengthDivisions=A.arcLengthDivisions,this}toJSON(){let A={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return A.arcLengthDivisions=this.arcLengthDivisions,A.type=this.type,A}fromJSON(A){return this.arcLengthDivisions=A.arcLengthDivisions,this}},mw=class extends UP{constructor(A=0,B=0,P=1,Q=1,D=0,g=Math.PI*2,E=!1,e=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=A,this.aY=B,this.xRadius=P,this.yRadius=Q,this.aStartAngle=D,this.aEndAngle=g,this.aClockwise=E,this.aRotation=e}getPoint(A,B=new HA){let P=B,Q=Math.PI*2,D=this.aEndAngle-this.aStartAngle,g=Math.abs(D)<Number.EPSILON;for(;D<0;)D+=Q;for(;D>Q;)D-=Q;D<Number.EPSILON&&(g?D=0:D=Q),this.aClockwise===!0&&!g&&(D===Q?D=-Q:D=D-Q);let E=this.aStartAngle+A*D,e=this.aX+this.xRadius*Math.cos(E),C=this.aY+this.yRadius*Math.sin(E);if(this.aRotation!==0){let t=Math.cos(this.aRotation),o=Math.sin(this.aRotation),s=e-this.aX,n=C-this.aY;e=s*t-n*o+this.aX,C=s*o+n*t+this.aY}return P.set(e,C)}copy(A){return super.copy(A),this.aX=A.aX,this.aY=A.aY,this.xRadius=A.xRadius,this.yRadius=A.yRadius,this.aStartAngle=A.aStartAngle,this.aEndAngle=A.aEndAngle,this.aClockwise=A.aClockwise,this.aRotation=A.aRotation,this}toJSON(){let A=super.toJSON();return A.aX=this.aX,A.aY=this.aY,A.xRadius=this.xRadius,A.yRadius=this.yRadius,A.aStartAngle=this.aStartAngle,A.aEndAngle=this.aEndAngle,A.aClockwise=this.aClockwise,A.aRotation=this.aRotation,A}fromJSON(A){return super.fromJSON(A),this.aX=A.aX,this.aY=A.aY,this.xRadius=A.xRadius,this.yRadius=A.yRadius,this.aStartAngle=A.aStartAngle,this.aEndAngle=A.aEndAngle,this.aClockwise=A.aClockwise,this.aRotation=A.aRotation,this}},UE=class extends mw{constructor(A,B,P,Q,D,g){super(A,B,P,P,Q,D,g),this.isArcCurve=!0,this.type="ArcCurve"}};function Sn(){let w=0,A=0,B=0,P=0;function Q(D,g,E,e){w=D,A=E,B=-3*D+3*g-2*E-e,P=2*D-2*g+E+e}return{initCatmullRom:function(D,g,E,e,C){Q(g,E,C*(E-D),C*(e-g))},initNonuniformCatmullRom:function(D,g,E,e,C,t,o){let s=(g-D)/C-(E-D)/(C+t)+(E-g)/t,n=(E-g)/t-(e-g)/(t+o)+(e-E)/o;s*=t,n*=t,Q(g,E,s,n)},calc:function(D){let g=D*D,E=g*D;return w+A*D+B*g+P*E}}}var qC=new Y,Ms=new Sn,as=new Sn,fs=new Sn,lE=class extends UP{constructor(A=[],B=!1,P="centripetal",Q=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=A,this.closed=B,this.curveType=P,this.tension=Q}getPoint(A,B=new Y){let P=B,Q=this.points,D=Q.length,g=(D-(this.closed?0:1))*A,E=Math.floor(g),e=g-E;this.closed?E+=E>0?0:(Math.floor(Math.abs(E)/D)+1)*D:e===0&&E===D-1&&(E=D-2,e=1);let C,t;this.closed||E>0?C=Q[(E-1)%D]:(qC.subVectors(Q[0],Q[1]).add(Q[0]),C=qC);let o=Q[E%D],s=Q[(E+1)%D];if(this.closed||E+2<D?t=Q[(E+2)%D]:(qC.subVectors(Q[D-1],Q[D-2]).add(Q[D-1]),t=qC),this.curveType==="centripetal"||this.curveType==="chordal"){let n=this.curveType==="chordal"?.5:.25,i=Math.pow(C.distanceToSquared(o),n),I=Math.pow(o.distanceToSquared(s),n),h=Math.pow(s.distanceToSquared(t),n);I<1e-4&&(I=1),i<1e-4&&(i=I),h<1e-4&&(h=I),Ms.initNonuniformCatmullRom(C.x,o.x,s.x,t.x,i,I,h),as.initNonuniformCatmullRom(C.y,o.y,s.y,t.y,i,I,h),fs.initNonuniformCatmullRom(C.z,o.z,s.z,t.z,i,I,h)}else this.curveType==="catmullrom"&&(Ms.initCatmullRom(C.x,o.x,s.x,t.x,this.tension),as.initCatmullRom(C.y,o.y,s.y,t.y,this.tension),fs.initCatmullRom(C.z,o.z,s.z,t.z,this.tension));return P.set(Ms.calc(e),as.calc(e),fs.calc(e)),P}copy(A){super.copy(A),this.points=[];for(let B=0,P=A.points.length;B<P;B++){let Q=A.points[B];this.points.push(Q.clone())}return this.closed=A.closed,this.curveType=A.curveType,this.tension=A.tension,this}toJSON(){let A=super.toJSON();A.points=[];for(let B=0,P=this.points.length;B<P;B++){let Q=this.points[B];A.points.push(Q.toArray())}return A.closed=this.closed,A.curveType=this.curveType,A.tension=this.tension,A}fromJSON(A){super.fromJSON(A),this.points=[];for(let B=0,P=A.points.length;B<P;B++){let Q=A.points[B];this.points.push(new Y().fromArray(Q))}return this.closed=A.closed,this.curveType=A.curveType,this.tension=A.tension,this}};function D8(w,A,B,P,Q){let D=(P-A)*.5,g=(Q-B)*.5,E=w*w,e=w*E;return(2*B-2*P+D+g)*e+(-3*B+3*P-2*D-g)*E+D*w+B}function Yr(w,A){let B=1-w;return B*B*A}function Gr(w,A){return 2*(1-w)*w*A}function Nr(w,A){return w*w*A}function AE(w,A,B,P){return Yr(w,A)+Gr(w,B)+Nr(w,P)}function Sr(w,A){let B=1-w;return B*B*B*A}function Or(w,A){let B=1-w;return 3*B*B*w*A}function Lr(w,A){return 3*(1-w)*w*w*A}function yr(w,A){return w*w*w*A}function BE(w,A,B,P,Q){return Sr(w,A)+Or(w,B)+Lr(w,P)+yr(w,Q)}var $D=class extends UP{constructor(A=new HA,B=new HA,P=new HA,Q=new HA){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=A,this.v1=B,this.v2=P,this.v3=Q}getPoint(A,B=new HA){let P=B,Q=this.v0,D=this.v1,g=this.v2,E=this.v3;return P.set(BE(A,Q.x,D.x,g.x,E.x),BE(A,Q.y,D.y,g.y,E.y)),P}copy(A){return super.copy(A),this.v0.copy(A.v0),this.v1.copy(A.v1),this.v2.copy(A.v2),this.v3.copy(A.v3),this}toJSON(){let A=super.toJSON();return A.v0=this.v0.toArray(),A.v1=this.v1.toArray(),A.v2=this.v2.toArray(),A.v3=this.v3.toArray(),A}fromJSON(A){return super.fromJSON(A),this.v0.fromArray(A.v0),this.v1.fromArray(A.v1),this.v2.fromArray(A.v2),this.v3.fromArray(A.v3),this}},jE=class extends UP{constructor(A=new Y,B=new Y,P=new Y,Q=new Y){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=A,this.v1=B,this.v2=P,this.v3=Q}getPoint(A,B=new Y){let P=B,Q=this.v0,D=this.v1,g=this.v2,E=this.v3;return P.set(BE(A,Q.x,D.x,g.x,E.x),BE(A,Q.y,D.y,g.y,E.y),BE(A,Q.z,D.z,g.z,E.z)),P}copy(A){return super.copy(A),this.v0.copy(A.v0),this.v1.copy(A.v1),this.v2.copy(A.v2),this.v3.copy(A.v3),this}toJSON(){let A=super.toJSON();return A.v0=this.v0.toArray(),A.v1=this.v1.toArray(),A.v2=this.v2.toArray(),A.v3=this.v3.toArray(),A}fromJSON(A){return super.fromJSON(A),this.v0.fromArray(A.v0),this.v1.fromArray(A.v1),this.v2.fromArray(A.v2),this.v3.fromArray(A.v3),this}},Ag=class extends UP{constructor(A=new HA,B=new HA){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=A,this.v2=B}getPoint(A,B=new HA){let P=B;return A===1?P.copy(this.v2):(P.copy(this.v2).sub(this.v1),P.multiplyScalar(A).add(this.v1)),P}getPointAt(A,B){return this.getPoint(A,B)}getTangent(A,B=new HA){return B.subVectors(this.v2,this.v1).normalize()}getTangentAt(A,B){return this.getTangent(A,B)}copy(A){return super.copy(A),this.v1.copy(A.v1),this.v2.copy(A.v2),this}toJSON(){let A=super.toJSON();return A.v1=this.v1.toArray(),A.v2=this.v2.toArray(),A}fromJSON(A){return super.fromJSON(A),this.v1.fromArray(A.v1),this.v2.fromArray(A.v2),this}},RE=class extends UP{constructor(A=new Y,B=new Y){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=A,this.v2=B}getPoint(A,B=new Y){let P=B;return A===1?P.copy(this.v2):(P.copy(this.v2).sub(this.v1),P.multiplyScalar(A).add(this.v1)),P}getPointAt(A,B){return this.getPoint(A,B)}getTangent(A,B=new Y){return B.subVectors(this.v2,this.v1).normalize()}getTangentAt(A,B){return this.getTangent(A,B)}copy(A){return super.copy(A),this.v1.copy(A.v1),this.v2.copy(A.v2),this}toJSON(){let A=super.toJSON();return A.v1=this.v1.toArray(),A.v2=this.v2.toArray(),A}fromJSON(A){return super.fromJSON(A),this.v1.fromArray(A.v1),this.v2.fromArray(A.v2),this}},Bg=class extends UP{constructor(A=new HA,B=new HA,P=new HA){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=A,this.v1=B,this.v2=P}getPoint(A,B=new HA){let P=B,Q=this.v0,D=this.v1,g=this.v2;return P.set(AE(A,Q.x,D.x,g.x),AE(A,Q.y,D.y,g.y)),P}copy(A){return super.copy(A),this.v0.copy(A.v0),this.v1.copy(A.v1),this.v2.copy(A.v2),this}toJSON(){let A=super.toJSON();return A.v0=this.v0.toArray(),A.v1=this.v1.toArray(),A.v2=this.v2.toArray(),A}fromJSON(A){return super.fromJSON(A),this.v0.fromArray(A.v0),this.v1.fromArray(A.v1),this.v2.fromArray(A.v2),this}},Pg=class extends UP{constructor(A=new Y,B=new Y,P=new Y){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=A,this.v1=B,this.v2=P}getPoint(A,B=new Y){let P=B,Q=this.v0,D=this.v1,g=this.v2;return P.set(AE(A,Q.x,D.x,g.x),AE(A,Q.y,D.y,g.y),AE(A,Q.z,D.z,g.z)),P}copy(A){return super.copy(A),this.v0.copy(A.v0),this.v1.copy(A.v1),this.v2.copy(A.v2),this}toJSON(){let A=super.toJSON();return A.v0=this.v0.toArray(),A.v1=this.v1.toArray(),A.v2=this.v2.toArray(),A}fromJSON(A){return super.fromJSON(A),this.v0.fromArray(A.v0),this.v1.fromArray(A.v1),this.v2.fromArray(A.v2),this}},Qg=class extends UP{constructor(A=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=A}getPoint(A,B=new HA){let P=B,Q=this.points,D=(Q.length-1)*A,g=Math.floor(D),E=D-g,e=Q[g===0?g:g-1],C=Q[g],t=Q[g>Q.length-2?Q.length-1:g+1],o=Q[g>Q.length-3?Q.length-1:g+2];return P.set(D8(E,e.x,C.x,t.x,o.x),D8(E,e.y,C.y,t.y,o.y)),P}copy(A){super.copy(A),this.points=[];for(let B=0,P=A.points.length;B<P;B++){let Q=A.points[B];this.points.push(Q.clone())}return this}toJSON(){let A=super.toJSON();A.points=[];for(let B=0,P=this.points.length;B<P;B++){let Q=this.points[B];A.points.push(Q.toArray())}return A}fromJSON(A){super.fromJSON(A),this.points=[];for(let B=0,P=A.points.length;B<P;B++){let Q=A.points[B];this.points.push(new HA().fromArray(Q))}return this}},Ut=Object.freeze({__proto__:null,ArcCurve:UE,CatmullRomCurve3:lE,CubicBezierCurve:$D,CubicBezierCurve3:jE,EllipseCurve:mw,LineCurve:Ag,LineCurve3:RE,QuadraticBezierCurve:Bg,QuadraticBezierCurve3:Pg,SplineCurve:Qg}),uE=class extends UP{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(A){this.curves.push(A)}closePath(){let A=this.curves[0].getPoint(0),B=this.curves[this.curves.length-1].getPoint(1);if(!A.equals(B)){let P=A.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ut[P](B,A))}return this}getPoint(A,B){let P=A*this.getLength(),Q=this.getCurveLengths(),D=0;for(;D<Q.length;){if(Q[D]>=P){let g=Q[D]-P,E=this.curves[D],e=E.getLength(),C=e===0?0:1-g/e;return E.getPointAt(C,B)}D++}return null}getLength(){let A=this.getCurveLengths();return A[A.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let A=[],B=0;for(let P=0,Q=this.curves.length;P<Q;P++)B+=this.curves[P].getLength(),A.push(B);return this.cacheLengths=A,A}getSpacedPoints(A=40){let B=[];for(let P=0;P<=A;P++)B.push(this.getPoint(P/A));return this.autoClose&&B.push(B[0]),B}getPoints(A=12){let B=[],P;for(let Q=0,D=this.curves;Q<D.length;Q++){let g=D[Q],E=g.isEllipseCurve?A*2:g.isLineCurve||g.isLineCurve3?1:g.isSplineCurve?A*g.points.length:A,e=g.getPoints(E);for(let C=0;C<e.length;C++){let t=e[C];P&&P.equals(t)||(B.push(t),P=t)}}return this.autoClose&&B.length>1&&!B[B.length-1].equals(B[0])&&B.push(B[0]),B}copy(A){super.copy(A),this.curves=[];for(let B=0,P=A.curves.length;B<P;B++){let Q=A.curves[B];this.curves.push(Q.clone())}return this.autoClose=A.autoClose,this}toJSON(){let A=super.toJSON();A.autoClose=this.autoClose,A.curves=[];for(let B=0,P=this.curves.length;B<P;B++){let Q=this.curves[B];A.curves.push(Q.toJSON())}return A}fromJSON(A){super.fromJSON(A),this.autoClose=A.autoClose,this.curves=[];for(let B=0,P=A.curves.length;B<P;B++){let Q=A.curves[B];this.curves.push(new Ut[Q.type]().fromJSON(Q))}return this}},bw=class extends uE{constructor(A){super(),this.type="Path",this.currentPoint=new HA,A&&this.setFromPoints(A)}setFromPoints(A){this.moveTo(A[0].x,A[0].y);for(let B=1,P=A.length;B<P;B++)this.lineTo(A[B].x,A[B].y);return this}moveTo(A,B){return this.currentPoint.set(A,B),this}lineTo(A,B){let P=new Ag(this.currentPoint.clone(),new HA(A,B));return this.curves.push(P),this.currentPoint.set(A,B),this}quadraticCurveTo(A,B,P,Q){let D=new Bg(this.currentPoint.clone(),new HA(A,B),new HA(P,Q));return this.curves.push(D),this.currentPoint.set(P,Q),this}bezierCurveTo(A,B,P,Q,D,g){let E=new $D(this.currentPoint.clone(),new HA(A,B),new HA(P,Q),new HA(D,g));return this.curves.push(E),this.currentPoint.set(D,g),this}splineThru(A){let B=[this.currentPoint.clone()].concat(A),P=new Qg(B);return this.curves.push(P),this.currentPoint.copy(A[A.length-1]),this}arc(A,B,P,Q,D,g){let E=this.currentPoint.x,e=this.currentPoint.y;return this.absarc(A+E,B+e,P,Q,D,g),this}absarc(A,B,P,Q,D,g){return this.absellipse(A,B,P,P,Q,D,g),this}ellipse(A,B,P,Q,D,g,E,e){let C=this.currentPoint.x,t=this.currentPoint.y;return this.absellipse(A+C,B+t,P,Q,D,g,E,e),this}absellipse(A,B,P,Q,D,g,E,e){let C=new mw(A,B,P,Q,D,g,E,e);if(this.curves.length>0){let o=C.getPoint(0);o.equals(this.currentPoint)||this.lineTo(o.x,o.y)}this.curves.push(C);let t=C.getPoint(1);return this.currentPoint.copy(t),this}copy(A){return super.copy(A),this.currentPoint.copy(A.currentPoint),this}toJSON(){let A=super.toJSON();return A.currentPoint=this.currentPoint.toArray(),A}fromJSON(A){return super.fromJSON(A),this.currentPoint.fromArray(A.currentPoint),this}},iQ=class extends bw{constructor(A){super(A),this.uuid=zP(),this.type="Shape",this.holes=[]}getPointsHoles(A){let B=[];for(let P=0,Q=this.holes.length;P<Q;P++)B[P]=this.holes[P].getPoints(A);return B}extractPoints(A){return{shape:this.getPoints(A),holes:this.getPointsHoles(A)}}copy(A){super.copy(A),this.holes=[];for(let B=0,P=A.holes.length;B<P;B++){let Q=A.holes[B];this.holes.push(Q.clone())}return this}toJSON(){let A=super.toJSON();A.uuid=this.uuid,A.holes=[];for(let B=0,P=this.holes.length;B<P;B++){let Q=this.holes[B];A.holes.push(Q.toJSON())}return A}fromJSON(A){super.fromJSON(A),this.uuid=A.uuid,this.holes=[];for(let B=0,P=A.holes.length;B<P;B++){let Q=A.holes[B];this.holes.push(new bw().fromJSON(Q))}return this}};function Wr(w,A,B=2){let P=A&&A.length,Q=P?A[0]*B:w.length,D=Fc(w,0,Q,B,!0),g=[];if(!D||D.next===D.prev)return g;let E,e,C;if(P&&(D=Xr(w,A,D,B)),w.length>80*B){E=1/0,e=1/0;let t=-1/0,o=-1/0;for(let s=B;s<Q;s+=B){let n=w[s],i=w[s+1];n<E&&(E=n),i<e&&(e=i),n>t&&(t=n),i>o&&(o=i)}C=Math.max(t-E,o-e),C=C!==0?32767/C:0}return xE(D,g,B,E,e,C,0),g}function Fc(w,A,B,P,Q){let D;if(Q===DF(w,A,B,P)>0)for(let g=A;g<B;g+=P)D=g8(g/P|0,w[g],w[g+1],D);else for(let g=B-P;g>=A;g-=P)D=g8(g/P|0,w[g],w[g+1],D);return D&&wg(D,D.next)&&(kE(D),D=D.next),D}function Kw(w,A){if(!w)return w;A||(A=w);let B=w,P;do if(P=!1,!B.steiner&&(wg(B,B.next)||uB(B.prev,B,B.next)===0)){if(kE(B),B=A=B.prev,B===B.next)break;P=!0}else B=B.next;while(P||B!==A);return A}function xE(w,A,B,P,Q,D,g){if(!w)return;!g&&D&&$r(w,P,Q,D);let E=w;for(;w.prev!==w.next;){let e=w.prev,C=w.next;if(D?br(w,P,Q,D):mr(w)){A.push(e.i,w.i,C.i),kE(w),w=C.next,E=C.next;continue}if(w=C,w===E){g?g===1?(w=Kr(Kw(w),A),xE(w,A,B,P,Q,D,2)):g===2&&Jr(w,A,B,P,Q,D):xE(Kw(w),A,B,P,Q,D,1);break}}}function mr(w){let A=w.prev,B=w,P=w.next;if(uB(A,B,P)>=0)return!1;let Q=A.x,D=B.x,g=P.x,E=A.y,e=B.y,C=P.y,t=Math.min(Q,D,g),o=Math.min(E,e,C),s=Math.max(Q,D,g),n=Math.max(E,e,C),i=P.next;for(;i!==A;){if(i.x>=t&&i.x<=s&&i.y>=o&&i.y<=n&&qg(Q,E,D,e,g,C,i.x,i.y)&&uB(i.prev,i,i.next)>=0)return!1;i=i.next}return!0}function br(w,A,B,P){let Q=w.prev,D=w,g=w.next;if(uB(Q,D,g)>=0)return!1;let E=Q.x,e=D.x,C=g.x,t=Q.y,o=D.y,s=g.y,n=Math.min(E,e,C),i=Math.min(t,o,s),I=Math.max(E,e,C),h=Math.max(t,o,s),c=ks(n,i,A,B,P),r=ks(I,h,A,B,P),F=w.prevZ,M=w.nextZ;for(;F&&F.z>=c&&M&&M.z<=r;){if(F.x>=n&&F.x<=I&&F.y>=i&&F.y<=h&&F!==Q&&F!==g&&qg(E,t,e,o,C,s,F.x,F.y)&&uB(F.prev,F,F.next)>=0||(F=F.prevZ,M.x>=n&&M.x<=I&&M.y>=i&&M.y<=h&&M!==Q&&M!==g&&qg(E,t,e,o,C,s,M.x,M.y)&&uB(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;F&&F.z>=c;){if(F.x>=n&&F.x<=I&&F.y>=i&&F.y<=h&&F!==Q&&F!==g&&qg(E,t,e,o,C,s,F.x,F.y)&&uB(F.prev,F,F.next)>=0)return!1;F=F.prevZ}for(;M&&M.z<=r;){if(M.x>=n&&M.x<=I&&M.y>=i&&M.y<=h&&M!==Q&&M!==g&&qg(E,t,e,o,C,s,M.x,M.y)&&uB(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Kr(w,A){let B=w;do{let P=B.prev,Q=B.next.next;!wg(P,Q)&&ac(P,B,B.next,Q)&&zE(P,Q)&&zE(Q,P)&&(A.push(P.i,B.i,Q.i),kE(B),kE(B.next),B=w=Q),B=B.next}while(B!==w);return Kw(B)}function Jr(w,A,B,P,Q,D){let g=w;do{let E=g.next.next;for(;E!==g.prev;){if(g.i!==E.i&&PF(g,E)){let e=fc(g,E);g=Kw(g,g.next),e=Kw(e,e.next),xE(g,A,B,P,Q,D,0),xE(e,A,B,P,Q,D,0);return}E=E.next}g=g.next}while(g!==w)}function Xr(w,A,B,P){let Q=[];for(let D=0,g=A.length;D<g;D++){let E=A[D]*P,e=D<g-1?A[D+1]*P:w.length,C=Fc(w,E,e,P,!1);C===C.next&&(C.steiner=!0),Q.push(BF(C))}Q.sort(Vr);for(let D=0;D<Q.length;D++)B=Zr(Q[D],B);return B}function Vr(w,A){let B=w.x-A.x;if(B===0&&(B=w.y-A.y,B===0)){let P=(w.next.y-w.y)/(w.next.x-w.x),Q=(A.next.y-A.y)/(A.next.x-A.x);B=P-Q}return B}function Zr(w,A){let B=qr(w,A);if(!B)return A;let P=fc(B,w);return Kw(P,P.next),Kw(B,B.next)}function qr(w,A){let B=A,P=w.x,Q=w.y,D=-1/0,g;if(wg(w,B))return B;do{if(wg(w,B.next))return B.next;if(Q<=B.y&&Q>=B.next.y&&B.next.y!==B.y){let o=B.x+(Q-B.y)*(B.next.x-B.x)/(B.next.y-B.y);if(o<=P&&o>D&&(D=o,g=B.x<B.next.x?B:B.next,o===P))return g}B=B.next}while(B!==A);if(!g)return null;let E=g,e=g.x,C=g.y,t=1/0;B=g;do{if(P>=B.x&&B.x>=e&&P!==B.x&&Mc(Q<C?P:D,Q,e,C,Q<C?D:P,Q,B.x,B.y)){let o=Math.abs(Q-B.y)/(P-B.x);zE(B,w)&&(o<t||o===t&&(B.x>g.x||B.x===g.x&&_r(g,B)))&&(g=B,t=o)}B=B.next}while(B!==E);return g}function _r(w,A){return uB(w.prev,w,A.prev)<0&&uB(A.next,w,w.next)<0}function $r(w,A,B,P){let Q=w;do Q.z===0&&(Q.z=ks(Q.x,Q.y,A,B,P)),Q.prevZ=Q.prev,Q.nextZ=Q.next,Q=Q.next;while(Q!==w);Q.prevZ.nextZ=null,Q.prevZ=null,AF(Q)}function AF(w){let A,B=1;do{let P=w,Q;w=null;let D=null;for(A=0;P;){A++;let g=P,E=0;for(let C=0;C<B&&(E++,g=g.nextZ,!!g);C++);let e=B;for(;E>0||e>0&&g;)E!==0&&(e===0||!g||P.z<=g.z)?(Q=P,P=P.nextZ,E--):(Q=g,g=g.nextZ,e--),D?D.nextZ=Q:w=Q,Q.prevZ=D,D=Q;P=g}D.nextZ=null,B*=2}while(A>1);return w}function ks(w,A,B,P,Q){return w=(w-B)*Q|0,A=(A-P)*Q|0,w=(w|w<<8)&16711935,w=(w|w<<4)&252645135,w=(w|w<<2)&858993459,w=(w|w<<1)&1431655765,A=(A|A<<8)&16711935,A=(A|A<<4)&252645135,A=(A|A<<2)&858993459,A=(A|A<<1)&1431655765,w|A<<1}function BF(w){let A=w,B=w;do(A.x<B.x||A.x===B.x&&A.y<B.y)&&(B=A),A=A.next;while(A!==w);return B}function Mc(w,A,B,P,Q,D,g,E){return(Q-g)*(A-E)>=(w-g)*(D-E)&&(w-g)*(P-E)>=(B-g)*(A-E)&&(B-g)*(D-E)>=(Q-g)*(P-E)}function qg(w,A,B,P,Q,D,g,E){return!(w===g&&A===E)&&Mc(w,A,B,P,Q,D,g,E)}function PF(w,A){return w.next.i!==A.i&&w.prev.i!==A.i&&!QF(w,A)&&(zE(w,A)&&zE(A,w)&&wF(w,A)&&(uB(w.prev,w,A.prev)||uB(w,A.prev,A))||wg(w,A)&&uB(w.prev,w,w.next)>0&&uB(A.prev,A,A.next)>0)}function uB(w,A,B){return(A.y-w.y)*(B.x-A.x)-(A.x-w.x)*(B.y-A.y)}function wg(w,A){return w.x===A.x&&w.y===A.y}function ac(w,A,B,P){let Q=$C(uB(w,A,B)),D=$C(uB(w,A,P)),g=$C(uB(B,P,w)),E=$C(uB(B,P,A));return!!(Q!==D&&g!==E||Q===0&&_C(w,B,A)||D===0&&_C(w,P,A)||g===0&&_C(B,w,P)||E===0&&_C(B,A,P))}function _C(w,A,B){return A.x<=Math.max(w.x,B.x)&&A.x>=Math.min(w.x,B.x)&&A.y<=Math.max(w.y,B.y)&&A.y>=Math.min(w.y,B.y)}function $C(w){return w>0?1:w<0?-1:0}function QF(w,A){let B=w;do{if(B.i!==w.i&&B.next.i!==w.i&&B.i!==A.i&&B.next.i!==A.i&&ac(B,B.next,w,A))return!0;B=B.next}while(B!==w);return!1}function zE(w,A){return uB(w.prev,w,w.next)<0?uB(w,A,w.next)>=0&&uB(w,w.prev,A)>=0:uB(w,A,w.prev)<0||uB(w,w.next,A)<0}function wF(w,A){let B=w,P=!1,Q=(w.x+A.x)/2,D=(w.y+A.y)/2;do B.y>D!=B.next.y>D&&B.next.y!==B.y&&Q<(B.next.x-B.x)*(D-B.y)/(B.next.y-B.y)+B.x&&(P=!P),B=B.next;while(B!==w);return P}function fc(w,A){let B=ds(w.i,w.x,w.y),P=ds(A.i,A.x,A.y),Q=w.next,D=A.prev;return w.next=A,A.prev=w,B.next=Q,Q.prev=B,P.next=B,B.prev=P,D.next=P,P.prev=D,P}function g8(w,A,B,P){let Q=ds(w,A,B);return P?(Q.next=P.next,Q.prev=P,P.next.prev=Q,P.next=Q):(Q.prev=Q,Q.next=Q),Q}function kE(w){w.next.prev=w.prev,w.prev.next=w.next,w.prevZ&&(w.prevZ.nextZ=w.nextZ),w.nextZ&&(w.nextZ.prevZ=w.prevZ)}function ds(w,A,B){return{i:w,x:A,y:B,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function DF(w,A,B,P){let Q=0;for(let D=A,g=B-P;D<B;D+=P)Q+=(w[g]-w[D])*(w[D+1]+w[g+1]),g=D;return Q}var ps=class{static triangulate(A,B,P=2){return Wr(A,B,P)}},bP=class w{static area(A){let B=A.length,P=0;for(let Q=B-1,D=0;D<B;Q=D++)P+=A[Q].x*A[D].y-A[D].x*A[Q].y;return P*.5}static isClockWise(A){return w.area(A)<0}static triangulateShape(A,B){let P=[],Q=[],D=[];E8(A),e8(P,A);let g=A.length;B.forEach(E8);for(let e=0;e<B.length;e++)Q.push(g),g+=B[e].length,e8(P,B[e]);let E=ps.triangulate(P,Q);for(let e=0;e<E.length;e+=3)D.push(E.slice(e,e+3));return D}};function E8(w){let A=w.length;A>2&&w[A-1].equals(w[0])&&w.pop()}function e8(w,A){for(let B=0;B<A.length;B++)w.push(A[B].x),w.push(A[B].y)}var dE=class w extends QB{constructor(A=new iQ([new HA(.5,.5),new HA(-.5,.5),new HA(-.5,-.5),new HA(.5,-.5)]),B={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:A,options:B},A=Array.isArray(A)?A:[A];let P=this,Q=[],D=[];for(let E=0,e=A.length;E<e;E++){let C=A[E];g(C)}this.setAttribute("position",new yA(Q,3)),this.setAttribute("uv",new yA(D,2)),this.computeVertexNormals();function g(E){let e=[],C=B.curveSegments!==void 0?B.curveSegments:12,t=B.steps!==void 0?B.steps:1,o=B.depth!==void 0?B.depth:1,s=B.bevelEnabled!==void 0?B.bevelEnabled:!0,n=B.bevelThickness!==void 0?B.bevelThickness:.2,i=B.bevelSize!==void 0?B.bevelSize:n-.1,I=B.bevelOffset!==void 0?B.bevelOffset:0,h=B.bevelSegments!==void 0?B.bevelSegments:3,c=B.extrudePath,r=B.UVGenerator!==void 0?B.UVGenerator:gF,F,M=!1,j,U,d,p;c&&(F=c.getSpacedPoints(t),M=!0,s=!1,j=c.computeFrenetFrames(t,!1),U=new Y,d=new Y,p=new Y),s||(h=0,n=0,i=0,I=0);let f=E.extractPoints(C),a=f.shape,k=f.holes;if(!bP.isClockWise(a)){a=a.reverse();for(let QA=0,J=k.length;QA<J;QA++){let $=k[QA];bP.isClockWise($)&&(k[QA]=$.reverse())}}function V(QA){let $=10000000000000001e-36,wA=QA[0];for(let rA=1;rA<=QA.length;rA++){let TA=rA%QA.length,R=QA[TA],RA=R.x-wA.x,zA=R.y-wA.y,x=RA*RA+zA*zA,H=Math.max(Math.abs(R.x),Math.abs(R.y),Math.abs(wA.x),Math.abs(wA.y)),y=$*H*H;if(x<=y){QA.splice(TA,1),rA--;continue}wA=R}}V(a),k.forEach(V);let Z=k.length,PA=a;for(let QA=0;QA<Z;QA++){let J=k[QA];a=a.concat(J)}function T(QA,J,$){return J||console.error("THREE.ExtrudeGeometry: vec does not exist"),QA.clone().addScaledVector(J,$)}let N=a.length;function G(QA,J,$){let wA,rA,TA,R=QA.x-J.x,RA=QA.y-J.y,zA=$.x-QA.x,x=$.y-QA.y,H=R*R+RA*RA,y=R*x-RA*zA;if(Math.abs(y)>Number.EPSILON){let DA=Math.sqrt(H),gA=Math.sqrt(zA*zA+x*x),EA=J.x-RA/DA,kA=J.y+R/DA,CA=$.x-x/gA,lA=$.y+zA/gA,pA=((CA-EA)*x-(lA-kA)*zA)/(R*x-RA*zA);wA=EA+R*pA-QA.x,rA=kA+RA*pA-QA.y;let FA=wA*wA+rA*rA;if(FA<=2)return new HA(wA,rA);TA=Math.sqrt(FA/2)}else{let DA=!1;R>Number.EPSILON?zA>Number.EPSILON&&(DA=!0):R<-Number.EPSILON?zA<-Number.EPSILON&&(DA=!0):Math.sign(RA)===Math.sign(x)&&(DA=!0),DA?(wA=-RA,rA=R,TA=Math.sqrt(H)):(wA=R,rA=RA,TA=Math.sqrt(H/2))}return new HA(wA/TA,rA/TA)}let l=[];for(let QA=0,J=PA.length,$=J-1,wA=QA+1;QA<J;QA++,$++,wA++)$===J&&($=0),wA===J&&(wA=0),l[QA]=G(PA[QA],PA[$],PA[wA]);let m=[],BA,X=l.concat();for(let QA=0,J=Z;QA<J;QA++){let $=k[QA];BA=[];for(let wA=0,rA=$.length,TA=rA-1,R=wA+1;wA<rA;wA++,TA++,R++)TA===rA&&(TA=0),R===rA&&(R=0),BA[wA]=G($[wA],$[TA],$[R]);m.push(BA),X=X.concat(BA)}let nA;if(h===0)nA=bP.triangulateShape(PA,k);else{let QA=[],J=[];for(let $=0;$<h;$++){let wA=$/h,rA=n*Math.cos(wA*Math.PI/2),TA=i*Math.sin(wA*Math.PI/2)+I;for(let R=0,RA=PA.length;R<RA;R++){let zA=T(PA[R],l[R],TA);aA(zA.x,zA.y,-rA),wA===0&&QA.push(zA)}for(let R=0,RA=Z;R<RA;R++){let zA=k[R];BA=m[R];let x=[];for(let H=0,y=zA.length;H<y;H++){let DA=T(zA[H],BA[H],TA);aA(DA.x,DA.y,-rA),wA===0&&x.push(DA)}wA===0&&J.push(x)}}nA=bP.triangulateShape(QA,J)}let hA=nA.length,IA=i+I;for(let QA=0;QA<N;QA++){let J=s?T(a[QA],X[QA],IA):a[QA];M?(d.copy(j.normals[0]).multiplyScalar(J.x),U.copy(j.binormals[0]).multiplyScalar(J.y),p.copy(F[0]).add(d).add(U),aA(p.x,p.y,p.z)):aA(J.x,J.y,0)}for(let QA=1;QA<=t;QA++)for(let J=0;J<N;J++){let $=s?T(a[J],X[J],IA):a[J];M?(d.copy(j.normals[QA]).multiplyScalar($.x),U.copy(j.binormals[QA]).multiplyScalar($.y),p.copy(F[QA]).add(d).add(U),aA(p.x,p.y,p.z)):aA($.x,$.y,o/t*QA)}for(let QA=h-1;QA>=0;QA--){let J=QA/h,$=n*Math.cos(J*Math.PI/2),wA=i*Math.sin(J*Math.PI/2)+I;for(let rA=0,TA=PA.length;rA<TA;rA++){let R=T(PA[rA],l[rA],wA);aA(R.x,R.y,o+$)}for(let rA=0,TA=k.length;rA<TA;rA++){let R=k[rA];BA=m[rA];for(let RA=0,zA=R.length;RA<zA;RA++){let x=T(R[RA],BA[RA],wA);M?aA(x.x,x.y+F[t-1].y,F[t-1].x+$):aA(x.x,x.y,o+$)}}}b(),W();function b(){let QA=Q.length/3;if(s){let J=0,$=N*J;for(let wA=0;wA<hA;wA++){let rA=nA[wA];v(rA[2]+$,rA[1]+$,rA[0]+$)}J=t+h*2,$=N*J;for(let wA=0;wA<hA;wA++){let rA=nA[wA];v(rA[0]+$,rA[1]+$,rA[2]+$)}}else{for(let J=0;J<hA;J++){let $=nA[J];v($[2],$[1],$[0])}for(let J=0;J<hA;J++){let $=nA[J];v($[0]+N*t,$[1]+N*t,$[2]+N*t)}}P.addGroup(QA,Q.length/3-QA,0)}function W(){let QA=Q.length/3,J=0;eA(PA,J),J+=PA.length;for(let $=0,wA=k.length;$<wA;$++){let rA=k[$];eA(rA,J),J+=rA.length}P.addGroup(QA,Q.length/3-QA,1)}function eA(QA,J){let $=QA.length;for(;--$>=0;){let wA=$,rA=$-1;rA<0&&(rA=QA.length-1);for(let TA=0,R=t+h*2;TA<R;TA++){let RA=N*TA,zA=N*(TA+1),x=J+wA+RA,H=J+rA+RA,y=J+rA+zA,DA=J+wA+zA;_(x,H,y,DA)}}}function aA(QA,J,$){e.push(QA),e.push(J),e.push($)}function v(QA,J,$){iA(QA),iA(J),iA($);let wA=Q.length/3,rA=r.generateTopUV(P,Q,wA-3,wA-2,wA-1);u(rA[0]),u(rA[1]),u(rA[2])}function _(QA,J,$,wA){iA(QA),iA(J),iA(wA),iA(J),iA($),iA(wA);let rA=Q.length/3,TA=r.generateSideWallUV(P,Q,rA-6,rA-3,rA-2,rA-1);u(TA[0]),u(TA[1]),u(TA[3]),u(TA[1]),u(TA[2]),u(TA[3])}function iA(QA){Q.push(e[QA*3+0]),Q.push(e[QA*3+1]),Q.push(e[QA*3+2])}function u(QA){D.push(QA.x),D.push(QA.y)}}}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}toJSON(){let A=super.toJSON(),B=this.parameters.shapes,P=this.parameters.options;return EF(B,P,A)}static fromJSON(A,B){let P=[];for(let D=0,g=A.shapes.length;D<g;D++){let E=B[A.shapes[D]];P.push(E)}let Q=A.options.extrudePath;return Q!==void 0&&(A.options.extrudePath=new Ut[Q.type]().fromJSON(Q)),new w(P,A.options)}},gF={generateTopUV:function(w,A,B,P,Q){let D=A[B*3],g=A[B*3+1],E=A[P*3],e=A[P*3+1],C=A[Q*3],t=A[Q*3+1];return[new HA(D,g),new HA(E,e),new HA(C,t)]},generateSideWallUV:function(w,A,B,P,Q,D){let g=A[B*3],E=A[B*3+1],e=A[B*3+2],C=A[P*3],t=A[P*3+1],o=A[P*3+2],s=A[Q*3],n=A[Q*3+1],i=A[Q*3+2],I=A[D*3],h=A[D*3+1],c=A[D*3+2];return Math.abs(E-t)<Math.abs(g-C)?[new HA(g,1-e),new HA(C,1-o),new HA(s,1-i),new HA(I,1-c)]:[new HA(E,1-e),new HA(t,1-o),new HA(n,1-i),new HA(h,1-c)]}};function EF(w,A,B){if(B.shapes=[],Array.isArray(w))for(let P=0,Q=w.length;P<Q;P++){let D=w[P];B.shapes.push(D.uuid)}else B.shapes.push(w.uuid);return B.options=Object.assign({},A),A.extrudePath!==void 0&&(B.options.extrudePath=A.extrudePath.toJSON()),B}var pE=class w extends GQ{constructor(A=1,B=0){let P=(1+Math.sqrt(5))/2,Q=[-1,P,0,1,P,0,-1,-P,0,1,-P,0,0,-1,P,0,1,P,0,-1,-P,0,1,-P,P,0,-1,P,0,1,-P,0,-1,-P,0,1],D=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(Q,D,A,B),this.type="IcosahedronGeometry",this.parameters={radius:A,detail:B}}static fromJSON(A){return new w(A.radius,A.detail)}},vE=class w extends QB{constructor(A=[new HA(0,-.5),new HA(.5,0),new HA(0,.5)],B=12,P=0,Q=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:A,segments:B,phiStart:P,phiLength:Q},B=Math.floor(B),Q=_A(Q,0,Math.PI*2);let D=[],g=[],E=[],e=[],C=[],t=1/B,o=new Y,s=new HA,n=new Y,i=new Y,I=new Y,h=0,c=0;for(let r=0;r<=A.length-1;r++)switch(r){case 0:h=A[r+1].x-A[r].x,c=A[r+1].y-A[r].y,n.x=c*1,n.y=-h,n.z=c*0,I.copy(n),n.normalize(),e.push(n.x,n.y,n.z);break;case A.length-1:e.push(I.x,I.y,I.z);break;default:h=A[r+1].x-A[r].x,c=A[r+1].y-A[r].y,n.x=c*1,n.y=-h,n.z=c*0,i.copy(n),n.x+=I.x,n.y+=I.y,n.z+=I.z,n.normalize(),e.push(n.x,n.y,n.z),I.copy(i)}for(let r=0;r<=B;r++){let F=P+r*t*Q,M=Math.sin(F),j=Math.cos(F);for(let U=0;U<=A.length-1;U++){o.x=A[U].x*M,o.y=A[U].y,o.z=A[U].x*j,g.push(o.x,o.y,o.z),s.x=r/B,s.y=U/(A.length-1),E.push(s.x,s.y);let d=e[3*U+0]*M,p=e[3*U+1],f=e[3*U+0]*j;C.push(d,p,f)}}for(let r=0;r<B;r++)for(let F=0;F<A.length-1;F++){let M=F+r*A.length,j=M,U=M+A.length,d=M+A.length+1,p=M+1;D.push(j,U,p),D.push(d,p,U)}this.setIndex(D),this.setAttribute("position",new yA(g,3)),this.setAttribute("uv",new yA(E,2)),this.setAttribute("normal",new yA(C,3))}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}static fromJSON(A){return new w(A.points,A.segments,A.phiStart,A.phiLength)}},Dg=class w extends GQ{constructor(A=1,B=0){let P=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],Q=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(P,Q,A,B),this.type="OctahedronGeometry",this.parameters={radius:A,detail:B}}static fromJSON(A){return new w(A.radius,A.detail)}},Jw=class w extends QB{constructor(A=1,B=1,P=1,Q=1){super(),this.type="PlaneGeometry",this.parameters={width:A,height:B,widthSegments:P,heightSegments:Q};let D=A/2,g=B/2,E=Math.floor(P),e=Math.floor(Q),C=E+1,t=e+1,o=A/E,s=B/e,n=[],i=[],I=[],h=[];for(let c=0;c<t;c++){let r=c*s-g;for(let F=0;F<C;F++){let M=F*o-D;i.push(M,-r,0),I.push(0,0,1),h.push(F/E),h.push(1-c/e)}}for(let c=0;c<e;c++)for(let r=0;r<E;r++){let F=r+C*c,M=r+C*(c+1),j=r+1+C*(c+1),U=r+1+C*c;n.push(F,M,U),n.push(M,j,U)}this.setIndex(n),this.setAttribute("position",new yA(i,3)),this.setAttribute("normal",new yA(I,3)),this.setAttribute("uv",new yA(h,2))}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}static fromJSON(A){return new w(A.width,A.height,A.widthSegments,A.heightSegments)}},YE=class w extends QB{constructor(A=.5,B=1,P=32,Q=1,D=0,g=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:A,outerRadius:B,thetaSegments:P,phiSegments:Q,thetaStart:D,thetaLength:g},P=Math.max(3,P),Q=Math.max(1,Q);let E=[],e=[],C=[],t=[],o=A,s=(B-A)/Q,n=new Y,i=new HA;for(let I=0;I<=Q;I++){for(let h=0;h<=P;h++){let c=D+h/P*g;n.x=o*Math.cos(c),n.y=o*Math.sin(c),e.push(n.x,n.y,n.z),C.push(0,0,1),i.x=(n.x/B+1)/2,i.y=(n.y/B+1)/2,t.push(i.x,i.y)}o+=s}for(let I=0;I<Q;I++){let h=I*(P+1);for(let c=0;c<P;c++){let r=c+h,F=r,M=r+P+1,j=r+P+2,U=r+1;E.push(F,M,U),E.push(M,j,U)}}this.setIndex(E),this.setAttribute("position",new yA(e,3)),this.setAttribute("normal",new yA(C,3)),this.setAttribute("uv",new yA(t,2))}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}static fromJSON(A){return new w(A.innerRadius,A.outerRadius,A.thetaSegments,A.phiSegments,A.thetaStart,A.thetaLength)}},GE=class w extends QB{constructor(A=new iQ([new HA(0,.5),new HA(-.5,-.5),new HA(.5,-.5)]),B=12){super(),this.type="ShapeGeometry",this.parameters={shapes:A,curveSegments:B};let P=[],Q=[],D=[],g=[],E=0,e=0;if(Array.isArray(A)===!1)C(A);else for(let t=0;t<A.length;t++)C(A[t]),this.addGroup(E,e,t),E+=e,e=0;this.setIndex(P),this.setAttribute("position",new yA(Q,3)),this.setAttribute("normal",new yA(D,3)),this.setAttribute("uv",new yA(g,2));function C(t){let o=Q.length/3,s=t.extractPoints(B),n=s.shape,i=s.holes;bP.isClockWise(n)===!1&&(n=n.reverse());for(let h=0,c=i.length;h<c;h++){let r=i[h];bP.isClockWise(r)===!0&&(i[h]=r.reverse())}let I=bP.triangulateShape(n,i);for(let h=0,c=i.length;h<c;h++){let r=i[h];n=n.concat(r)}for(let h=0,c=n.length;h<c;h++){let r=n[h];Q.push(r.x,r.y,0),D.push(0,0,1),g.push(r.x,r.y)}for(let h=0,c=I.length;h<c;h++){let r=I[h],F=r[0]+o,M=r[1]+o,j=r[2]+o;P.push(F,M,j),e+=3}}}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}toJSON(){let A=super.toJSON(),B=this.parameters.shapes;return eF(B,A)}static fromJSON(A,B){let P=[];for(let Q=0,D=A.shapes.length;Q<D;Q++){let g=B[A.shapes[Q]];P.push(g)}return new w(P,A.curveSegments)}};function eF(w,A){if(A.shapes=[],Array.isArray(w))for(let B=0,P=w.length;B<P;B++){let Q=w[B];A.shapes.push(Q.uuid)}else A.shapes.push(w.uuid);return A}var gg=class w extends QB{constructor(A=1,B=32,P=16,Q=0,D=Math.PI*2,g=0,E=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:A,widthSegments:B,heightSegments:P,phiStart:Q,phiLength:D,thetaStart:g,thetaLength:E},B=Math.max(3,Math.floor(B)),P=Math.max(2,Math.floor(P));let e=Math.min(g+E,Math.PI),C=0,t=[],o=new Y,s=new Y,n=[],i=[],I=[],h=[];for(let c=0;c<=P;c++){let r=[],F=c/P,M=0;c===0&&g===0?M=.5/B:c===P&&e===Math.PI&&(M=-.5/B);for(let j=0;j<=B;j++){let U=j/B;o.x=-A*Math.cos(Q+U*D)*Math.sin(g+F*E),o.y=A*Math.cos(g+F*E),o.z=A*Math.sin(Q+U*D)*Math.sin(g+F*E),i.push(o.x,o.y,o.z),s.copy(o).normalize(),I.push(s.x,s.y,s.z),h.push(U+M,1-F),r.push(C++)}t.push(r)}for(let c=0;c<P;c++)for(let r=0;r<B;r++){let F=t[c][r+1],M=t[c][r],j=t[c+1][r],U=t[c+1][r+1];(c!==0||g>0)&&n.push(F,M,U),(c!==P-1||e<Math.PI)&&n.push(M,j,U)}this.setIndex(n),this.setAttribute("position",new yA(i,3)),this.setAttribute("normal",new yA(I,3)),this.setAttribute("uv",new yA(h,2))}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}static fromJSON(A){return new w(A.radius,A.widthSegments,A.heightSegments,A.phiStart,A.phiLength,A.thetaStart,A.thetaLength)}},NE=class w extends GQ{constructor(A=1,B=0){let P=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],Q=[2,1,0,0,3,2,1,3,0,2,3,1];super(P,Q,A,B),this.type="TetrahedronGeometry",this.parameters={radius:A,detail:B}}static fromJSON(A){return new w(A.radius,A.detail)}},SE=class w extends QB{constructor(A=1,B=.4,P=12,Q=48,D=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:A,tube:B,radialSegments:P,tubularSegments:Q,arc:D},P=Math.floor(P),Q=Math.floor(Q);let g=[],E=[],e=[],C=[],t=new Y,o=new Y,s=new Y;for(let n=0;n<=P;n++)for(let i=0;i<=Q;i++){let I=i/Q*D,h=n/P*Math.PI*2;o.x=(A+B*Math.cos(h))*Math.cos(I),o.y=(A+B*Math.cos(h))*Math.sin(I),o.z=B*Math.sin(h),E.push(o.x,o.y,o.z),t.x=A*Math.cos(I),t.y=A*Math.sin(I),s.subVectors(o,t).normalize(),e.push(s.x,s.y,s.z),C.push(i/Q),C.push(n/P)}for(let n=1;n<=P;n++)for(let i=1;i<=Q;i++){let I=(Q+1)*n+i-1,h=(Q+1)*(n-1)+i-1,c=(Q+1)*(n-1)+i,r=(Q+1)*n+i;g.push(I,h,r),g.push(h,c,r)}this.setIndex(g),this.setAttribute("position",new yA(E,3)),this.setAttribute("normal",new yA(e,3)),this.setAttribute("uv",new yA(C,2))}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}static fromJSON(A){return new w(A.radius,A.tube,A.radialSegments,A.tubularSegments,A.arc)}},OE=class w extends QB{constructor(A=1,B=.4,P=64,Q=8,D=2,g=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:A,tube:B,tubularSegments:P,radialSegments:Q,p:D,q:g},P=Math.floor(P),Q=Math.floor(Q);let E=[],e=[],C=[],t=[],o=new Y,s=new Y,n=new Y,i=new Y,I=new Y,h=new Y,c=new Y;for(let F=0;F<=P;++F){let M=F/P*D*Math.PI*2;r(M,D,g,A,n),r(M+.01,D,g,A,i),h.subVectors(i,n),c.addVectors(i,n),I.crossVectors(h,c),c.crossVectors(I,h),I.normalize(),c.normalize();for(let j=0;j<=Q;++j){let U=j/Q*Math.PI*2,d=-B*Math.cos(U),p=B*Math.sin(U);o.x=n.x+(d*c.x+p*I.x),o.y=n.y+(d*c.y+p*I.y),o.z=n.z+(d*c.z+p*I.z),e.push(o.x,o.y,o.z),s.subVectors(o,n).normalize(),C.push(s.x,s.y,s.z),t.push(F/P),t.push(j/Q)}}for(let F=1;F<=P;F++)for(let M=1;M<=Q;M++){let j=(Q+1)*(F-1)+(M-1),U=(Q+1)*F+(M-1),d=(Q+1)*F+M,p=(Q+1)*(F-1)+M;E.push(j,U,p),E.push(U,d,p)}this.setIndex(E),this.setAttribute("position",new yA(e,3)),this.setAttribute("normal",new yA(C,3)),this.setAttribute("uv",new yA(t,2));function r(F,M,j,U,d){let p=Math.cos(F),f=Math.sin(F),a=j/M*F,k=Math.cos(a);d.x=U*(2+k)*.5*p,d.y=U*(2+k)*f*.5,d.z=U*Math.sin(a)*.5}}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}static fromJSON(A){return new w(A.radius,A.tube,A.tubularSegments,A.radialSegments,A.p,A.q)}},LE=class w extends QB{constructor(A=new Pg(new Y(-1,-1,0),new Y(-1,1,0),new Y(1,1,0)),B=64,P=1,Q=8,D=!1){super(),this.type="TubeGeometry",this.parameters={path:A,tubularSegments:B,radius:P,radialSegments:Q,closed:D};let g=A.computeFrenetFrames(B,D);this.tangents=g.tangents,this.normals=g.normals,this.binormals=g.binormals;let E=new Y,e=new Y,C=new HA,t=new Y,o=[],s=[],n=[],i=[];I(),this.setIndex(i),this.setAttribute("position",new yA(o,3)),this.setAttribute("normal",new yA(s,3)),this.setAttribute("uv",new yA(n,2));function I(){for(let F=0;F<B;F++)h(F);h(D===!1?B:0),r(),c()}function h(F){t=A.getPointAt(F/B,t);let M=g.normals[F],j=g.binormals[F];for(let U=0;U<=Q;U++){let d=U/Q*Math.PI*2,p=Math.sin(d),f=-Math.cos(d);e.x=f*M.x+p*j.x,e.y=f*M.y+p*j.y,e.z=f*M.z+p*j.z,e.normalize(),s.push(e.x,e.y,e.z),E.x=t.x+P*e.x,E.y=t.y+P*e.y,E.z=t.z+P*e.z,o.push(E.x,E.y,E.z)}}function c(){for(let F=1;F<=B;F++)for(let M=1;M<=Q;M++){let j=(Q+1)*(F-1)+(M-1),U=(Q+1)*F+(M-1),d=(Q+1)*F+M,p=(Q+1)*(F-1)+M;i.push(j,U,p),i.push(U,d,p)}}function r(){for(let F=0;F<=B;F++)for(let M=0;M<=Q;M++)C.x=F/B,C.y=M/Q,n.push(C.x,C.y)}}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}toJSON(){let A=super.toJSON();return A.path=this.parameters.path.toJSON(),A}static fromJSON(A){return new w(new Ut[A.path.type]().fromJSON(A.path),A.tubularSegments,A.radius,A.radialSegments,A.closed)}},yE=class extends QB{constructor(A=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:A},A!==null){let B=[],P=new Set,Q=new Y,D=new Y;if(A.index!==null){let g=A.attributes.position,E=A.index,e=A.groups;e.length===0&&(e=[{start:0,count:E.count,materialIndex:0}]);for(let C=0,t=e.length;C<t;++C){let o=e[C],s=o.start,n=o.count;for(let i=s,I=s+n;i<I;i+=3)for(let h=0;h<3;h++){let c=E.getX(i+h),r=E.getX(i+(h+1)%3);Q.fromBufferAttribute(g,c),D.fromBufferAttribute(g,r),C8(Q,D,P)===!0&&(B.push(Q.x,Q.y,Q.z),B.push(D.x,D.y,D.z))}}}else{let g=A.attributes.position;for(let E=0,e=g.count/3;E<e;E++)for(let C=0;C<3;C++){let t=3*E+C,o=3*E+(C+1)%3;Q.fromBufferAttribute(g,t),D.fromBufferAttribute(g,o),C8(Q,D,P)===!0&&(B.push(Q.x,Q.y,Q.z),B.push(D.x,D.y,D.z))}}this.setAttribute("position",new yA(B,3))}}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}};function C8(w,A,B){let P=`${w.x},${w.y},${w.z}-${A.x},${A.y},${A.z}`,Q=`${A.x},${A.y},${A.z}-${w.x},${w.y},${w.z}`;return B.has(P)===!0||B.has(Q)===!0?!1:(B.add(P),B.add(Q),!0)}var t8=Object.freeze({__proto__:null,BoxGeometry:Dw,CapsuleGeometry:aE,CircleGeometry:fE,ConeGeometry:_D,CylinderGeometry:qD,DodecahedronGeometry:HE,EdgesGeometry:TE,ExtrudeGeometry:dE,IcosahedronGeometry:pE,LatheGeometry:vE,OctahedronGeometry:Dg,PlaneGeometry:Jw,PolyhedronGeometry:GQ,RingGeometry:YE,ShapeGeometry:GE,SphereGeometry:gg,TetrahedronGeometry:NE,TorusGeometry:SE,TorusKnotGeometry:OE,TubeGeometry:LE,WireframeGeometry:yE}),WE=class extends mB{constructor(A){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new YA(0),this.transparent=!0,this.fog=!0,this.setValues(A)}copy(A){return super.copy(A),this.color.copy(A.color),this.fog=A.fog,this}},mE=class extends CP{constructor(A){super(A),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Eg=class extends mB{constructor(A){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new YA(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new YA(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=SQ,this.normalScale=new HA(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new TP,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(A)}copy(A){return super.copy(A),this.defines={STANDARD:""},this.color.copy(A.color),this.roughness=A.roughness,this.metalness=A.metalness,this.map=A.map,this.lightMap=A.lightMap,this.lightMapIntensity=A.lightMapIntensity,this.aoMap=A.aoMap,this.aoMapIntensity=A.aoMapIntensity,this.emissive.copy(A.emissive),this.emissiveMap=A.emissiveMap,this.emissiveIntensity=A.emissiveIntensity,this.bumpMap=A.bumpMap,this.bumpScale=A.bumpScale,this.normalMap=A.normalMap,this.normalMapType=A.normalMapType,this.normalScale.copy(A.normalScale),this.displacementMap=A.displacementMap,this.displacementScale=A.displacementScale,this.displacementBias=A.displacementBias,this.roughnessMap=A.roughnessMap,this.metalnessMap=A.metalnessMap,this.alphaMap=A.alphaMap,this.envMap=A.envMap,this.envMapRotation.copy(A.envMapRotation),this.envMapIntensity=A.envMapIntensity,this.wireframe=A.wireframe,this.wireframeLinewidth=A.wireframeLinewidth,this.wireframeLinecap=A.wireframeLinecap,this.wireframeLinejoin=A.wireframeLinejoin,this.flatShading=A.flatShading,this.fog=A.fog,this}},bE=class extends Eg{constructor(A){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new HA(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return _A(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(B){this.ior=(1+.4*B)/(1-.4*B)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new YA(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new YA(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new YA(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(A)}get anisotropy(){return this._anisotropy}set anisotropy(A){this._anisotropy>0!=A>0&&this.version++,this._anisotropy=A}get clearcoat(){return this._clearcoat}set clearcoat(A){this._clearcoat>0!=A>0&&this.version++,this._clearcoat=A}get iridescence(){return this._iridescence}set iridescence(A){this._iridescence>0!=A>0&&this.version++,this._iridescence=A}get dispersion(){return this._dispersion}set dispersion(A){this._dispersion>0!=A>0&&this.version++,this._dispersion=A}get sheen(){return this._sheen}set sheen(A){this._sheen>0!=A>0&&this.version++,this._sheen=A}get transmission(){return this._transmission}set transmission(A){this._transmission>0!=A>0&&this.version++,this._transmission=A}copy(A){return super.copy(A),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=A.anisotropy,this.anisotropyRotation=A.anisotropyRotation,this.anisotropyMap=A.anisotropyMap,this.clearcoat=A.clearcoat,this.clearcoatMap=A.clearcoatMap,this.clearcoatRoughness=A.clearcoatRoughness,this.clearcoatRoughnessMap=A.clearcoatRoughnessMap,this.clearcoatNormalMap=A.clearcoatNormalMap,this.clearcoatNormalScale.copy(A.clearcoatNormalScale),this.dispersion=A.dispersion,this.ior=A.ior,this.iridescence=A.iridescence,this.iridescenceMap=A.iridescenceMap,this.iridescenceIOR=A.iridescenceIOR,this.iridescenceThicknessRange=[...A.iridescenceThicknessRange],this.iridescenceThicknessMap=A.iridescenceThicknessMap,this.sheen=A.sheen,this.sheenColor.copy(A.sheenColor),this.sheenColorMap=A.sheenColorMap,this.sheenRoughness=A.sheenRoughness,this.sheenRoughnessMap=A.sheenRoughnessMap,this.transmission=A.transmission,this.transmissionMap=A.transmissionMap,this.thickness=A.thickness,this.thicknessMap=A.thicknessMap,this.attenuationDistance=A.attenuationDistance,this.attenuationColor.copy(A.attenuationColor),this.specularIntensity=A.specularIntensity,this.specularIntensityMap=A.specularIntensityMap,this.specularColor.copy(A.specularColor),this.specularColorMap=A.specularColorMap,this}},KE=class extends mB{constructor(A){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new YA(16777215),this.specular=new YA(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new YA(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=SQ,this.normalScale=new HA(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new TP,this.combine=cg,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(A)}copy(A){return super.copy(A),this.color.copy(A.color),this.specular.copy(A.specular),this.shininess=A.shininess,this.map=A.map,this.lightMap=A.lightMap,this.lightMapIntensity=A.lightMapIntensity,this.aoMap=A.aoMap,this.aoMapIntensity=A.aoMapIntensity,this.emissive.copy(A.emissive),this.emissiveMap=A.emissiveMap,this.emissiveIntensity=A.emissiveIntensity,this.bumpMap=A.bumpMap,this.bumpScale=A.bumpScale,this.normalMap=A.normalMap,this.normalMapType=A.normalMapType,this.normalScale.copy(A.normalScale),this.displacementMap=A.displacementMap,this.displacementScale=A.displacementScale,this.displacementBias=A.displacementBias,this.specularMap=A.specularMap,this.alphaMap=A.alphaMap,this.envMap=A.envMap,this.envMapRotation.copy(A.envMapRotation),this.combine=A.combine,this.reflectivity=A.reflectivity,this.refractionRatio=A.refractionRatio,this.wireframe=A.wireframe,this.wireframeLinewidth=A.wireframeLinewidth,this.wireframeLinecap=A.wireframeLinecap,this.wireframeLinejoin=A.wireframeLinejoin,this.flatShading=A.flatShading,this.fog=A.fog,this}},JE=class extends mB{constructor(A){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new YA(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new YA(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=SQ,this.normalScale=new HA(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(A)}copy(A){return super.copy(A),this.color.copy(A.color),this.map=A.map,this.gradientMap=A.gradientMap,this.lightMap=A.lightMap,this.lightMapIntensity=A.lightMapIntensity,this.aoMap=A.aoMap,this.aoMapIntensity=A.aoMapIntensity,this.emissive.copy(A.emissive),this.emissiveMap=A.emissiveMap,this.emissiveIntensity=A.emissiveIntensity,this.bumpMap=A.bumpMap,this.bumpScale=A.bumpScale,this.normalMap=A.normalMap,this.normalMapType=A.normalMapType,this.normalScale.copy(A.normalScale),this.displacementMap=A.displacementMap,this.displacementScale=A.displacementScale,this.displacementBias=A.displacementBias,this.alphaMap=A.alphaMap,this.wireframe=A.wireframe,this.wireframeLinewidth=A.wireframeLinewidth,this.wireframeLinecap=A.wireframeLinecap,this.wireframeLinejoin=A.wireframeLinejoin,this.fog=A.fog,this}},XE=class extends mB{constructor(A){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=SQ,this.normalScale=new HA(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(A)}copy(A){return super.copy(A),this.bumpMap=A.bumpMap,this.bumpScale=A.bumpScale,this.normalMap=A.normalMap,this.normalMapType=A.normalMapType,this.normalScale.copy(A.normalScale),this.displacementMap=A.displacementMap,this.displacementScale=A.displacementScale,this.displacementBias=A.displacementBias,this.wireframe=A.wireframe,this.wireframeLinewidth=A.wireframeLinewidth,this.flatShading=A.flatShading,this}},VE=class extends mB{constructor(A){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new YA(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new YA(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=SQ,this.normalScale=new HA(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new TP,this.combine=cg,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(A)}copy(A){return super.copy(A),this.color.copy(A.color),this.map=A.map,this.lightMap=A.lightMap,this.lightMapIntensity=A.lightMapIntensity,this.aoMap=A.aoMap,this.aoMapIntensity=A.aoMapIntensity,this.emissive.copy(A.emissive),this.emissiveMap=A.emissiveMap,this.emissiveIntensity=A.emissiveIntensity,this.bumpMap=A.bumpMap,this.bumpScale=A.bumpScale,this.normalMap=A.normalMap,this.normalMapType=A.normalMapType,this.normalScale.copy(A.normalScale),this.displacementMap=A.displacementMap,this.displacementScale=A.displacementScale,this.displacementBias=A.displacementBias,this.specularMap=A.specularMap,this.alphaMap=A.alphaMap,this.envMap=A.envMap,this.envMapRotation.copy(A.envMapRotation),this.combine=A.combine,this.reflectivity=A.reflectivity,this.refractionRatio=A.refractionRatio,this.wireframe=A.wireframe,this.wireframeLinewidth=A.wireframeLinewidth,this.wireframeLinecap=A.wireframeLinecap,this.wireframeLinejoin=A.wireframeLinejoin,this.flatShading=A.flatShading,this.fog=A.fog,this}},eg=class extends mB{constructor(A){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Tn,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(A)}copy(A){return super.copy(A),this.depthPacking=A.depthPacking,this.map=A.map,this.alphaMap=A.alphaMap,this.displacementMap=A.displacementMap,this.displacementScale=A.displacementScale,this.displacementBias=A.displacementBias,this.wireframe=A.wireframe,this.wireframeLinewidth=A.wireframeLinewidth,this}},Cg=class extends mB{constructor(A){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(A)}copy(A){return super.copy(A),this.map=A.map,this.alphaMap=A.alphaMap,this.displacementMap=A.displacementMap,this.displacementScale=A.displacementScale,this.displacementBias=A.displacementBias,this}},ZE=class extends mB{constructor(A){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new YA(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=SQ,this.normalScale=new HA(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.flatShading=!1,this.fog=!0,this.setValues(A)}copy(A){return super.copy(A),this.defines={MATCAP:""},this.color.copy(A.color),this.matcap=A.matcap,this.map=A.map,this.bumpMap=A.bumpMap,this.bumpScale=A.bumpScale,this.normalMap=A.normalMap,this.normalMapType=A.normalMapType,this.normalScale.copy(A.normalScale),this.displacementMap=A.displacementMap,this.displacementScale=A.displacementScale,this.displacementBias=A.displacementBias,this.alphaMap=A.alphaMap,this.flatShading=A.flatShading,this.fog=A.fog,this}},qE=class extends AP{constructor(A){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(A)}copy(A){return super.copy(A),this.scale=A.scale,this.dashSize=A.dashSize,this.gapSize=A.gapSize,this}};function kw(w,A){return!w||w.constructor===A?w:typeof A.BYTES_PER_ELEMENT=="number"?new A(w):Array.prototype.slice.call(w)}function Hc(w){return ArrayBuffer.isView(w)&&!(w instanceof DataView)}function Tc(w){function A(Q,D){return w[Q]-w[D]}let B=w.length,P=new Array(B);for(let Q=0;Q!==B;++Q)P[Q]=Q;return P.sort(A),P}function vs(w,A,B){let P=w.length,Q=new w.constructor(P);for(let D=0,g=0;g!==P;++D){let E=B[D]*A;for(let e=0;e!==A;++e)Q[g++]=w[E+e]}return Q}function On(w,A,B,P){let Q=1,D=w[0];for(;D!==void 0&&D[P]===void 0;)D=w[Q++];if(D===void 0)return;let g=D[P];if(g!==void 0)if(Array.isArray(g))do g=D[P],g!==void 0&&(A.push(D.time),B.push(...g)),D=w[Q++];while(D!==void 0);else if(g.toArray!==void 0)do g=D[P],g!==void 0&&(A.push(D.time),g.toArray(B,B.length)),D=w[Q++];while(D!==void 0);else do g=D[P],g!==void 0&&(A.push(D.time),B.push(g)),D=w[Q++];while(D!==void 0)}function CF(w,A,B,P,Q=30){let D=w.clone();D.name=A;let g=[];for(let e=0;e<D.tracks.length;++e){let C=D.tracks[e],t=C.getValueSize(),o=[],s=[];for(let n=0;n<C.times.length;++n){let i=C.times[n]*Q;if(!(i<B||i>=P)){o.push(C.times[n]);for(let I=0;I<t;++I)s.push(C.values[n*t+I])}}o.length!==0&&(C.times=kw(o,C.times.constructor),C.values=kw(s,C.values.constructor),g.push(C))}D.tracks=g;let E=1/0;for(let e=0;e<D.tracks.length;++e)E>D.tracks[e].times[0]&&(E=D.tracks[e].times[0]);for(let e=0;e<D.tracks.length;++e)D.tracks[e].shift(-1*E);return D.resetDuration(),D}function tF(w,A=0,B=w,P=30){P<=0&&(P=30);let Q=B.tracks.length,D=A/P;for(let g=0;g<Q;++g){let E=B.tracks[g],e=E.ValueTypeName;if(e==="bool"||e==="string")continue;let C=w.tracks.find(function(c){return c.name===E.name&&c.ValueTypeName===e});if(C===void 0)continue;let t=0,o=E.getValueSize();E.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(t=o/3);let s=0,n=C.getValueSize();C.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(s=n/3);let i=E.times.length-1,I;if(D<=E.times[0]){let c=t,r=o-t;I=E.values.slice(c,r)}else if(D>=E.times[i]){let c=i*o+t,r=c+o-t;I=E.values.slice(c,r)}else{let c=E.createInterpolant(),r=t,F=o-t;c.evaluate(D),I=c.resultBuffer.slice(r,F)}e==="quaternion"&&new PP().fromArray(I).normalize().conjugate().toArray(I);let h=C.times.length;for(let c=0;c<h;++c){let r=c*n+s;if(e==="quaternion")PP.multiplyQuaternionsFlat(C.values,r,I,0,C.values,r);else{let F=n-s*2;for(let M=0;M<F;++M)C.values[r+M]-=I[M]}}}return w.blendMode=Ro,w}var lt=class{static convertArray(A,B){return kw(A,B)}static isTypedArray(A){return Hc(A)}static getKeyframeOrder(A){return Tc(A)}static sortedArray(A,B,P){return vs(A,B,P)}static flattenJSON(A,B,P,Q){On(A,B,P,Q)}static subclip(A,B,P,Q,D=30){return CF(A,B,P,Q,D)}static makeClipAdditive(A,B=0,P=A,Q=30){return tF(A,B,P,Q)}},ew=class{constructor(A,B,P,Q){this.parameterPositions=A,this._cachedIndex=0,this.resultBuffer=Q!==void 0?Q:new B.constructor(P),this.sampleValues=B,this.valueSize=P,this.settings=null,this.DefaultSettings_={}}evaluate(A){let B=this.parameterPositions,P=this._cachedIndex,Q=B[P],D=B[P-1];A:{B:{let g;P:{Q:if(!(A<Q)){for(let E=P+2;;){if(Q===void 0){if(A<D)break Q;return P=B.length,this._cachedIndex=P,this.copySampleValue_(P-1)}if(P===E)break;if(D=Q,Q=B[++P],A<Q)break B}g=B.length;break P}if(!(A>=D)){let E=B[1];A<E&&(P=2,D=E);for(let e=P-2;;){if(D===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(P===e)break;if(Q=D,D=B[--P-1],A>=D)break B}g=P,P=0;break P}break A}for(;P<g;){let E=P+g>>>1;A<B[E]?g=E:P=E+1}if(Q=B[P],D=B[P-1],D===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(Q===void 0)return P=B.length,this._cachedIndex=P,this.copySampleValue_(P-1)}this._cachedIndex=P,this.intervalChanged_(P,D,Q)}return this.interpolate_(P,D,A,Q)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(A){let B=this.resultBuffer,P=this.sampleValues,Q=this.valueSize,D=A*Q;for(let g=0;g!==Q;++g)B[g]=P[D+g];return B}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},_E=class extends ew{constructor(A,B,P,Q){super(A,B,P,Q),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:$Q,endingEnd:$Q}}intervalChanged_(A,B,P){let Q=this.parameterPositions,D=A-2,g=A+1,E=Q[D],e=Q[g];if(E===void 0)switch(this.getSettings_().endingStart){case Aw:D=A,E=2*B-P;break;case ND:D=Q.length-2,E=B+Q[D]-Q[D+1];break;default:D=A,E=P}if(e===void 0)switch(this.getSettings_().endingEnd){case Aw:g=A,e=2*P-B;break;case ND:g=1,e=P+Q[1]-Q[0];break;default:g=A-1,e=B}let C=(P-B)*.5,t=this.valueSize;this._weightPrev=C/(B-E),this._weightNext=C/(e-P),this._offsetPrev=D*t,this._offsetNext=g*t}interpolate_(A,B,P,Q){let D=this.resultBuffer,g=this.sampleValues,E=this.valueSize,e=A*E,C=e-E,t=this._offsetPrev,o=this._offsetNext,s=this._weightPrev,n=this._weightNext,i=(P-B)/(Q-B),I=i*i,h=I*i,c=-s*h+2*s*I-s*i,r=(1+s)*h+(-1.5-2*s)*I+(-.5+s)*i+1,F=(-1-n)*h+(1.5+n)*I+.5*i,M=n*h-n*I;for(let j=0;j!==E;++j)D[j]=c*g[t+j]+r*g[C+j]+F*g[e+j]+M*g[o+j];return D}},tg=class extends ew{constructor(A,B,P,Q){super(A,B,P,Q)}interpolate_(A,B,P,Q){let D=this.resultBuffer,g=this.sampleValues,E=this.valueSize,e=A*E,C=e-E,t=(P-B)/(Q-B),o=1-t;for(let s=0;s!==E;++s)D[s]=g[C+s]*o+g[e+s]*t;return D}},$E=class extends ew{constructor(A,B,P,Q){super(A,B,P,Q)}interpolate_(A){return this.copySampleValue_(A-1)}},FP=class{constructor(A,B,P,Q){if(A===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(B===void 0||B.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+A);this.name=A,this.times=kw(B,this.TimeBufferType),this.values=kw(P,this.ValueBufferType),this.setInterpolation(Q||this.DefaultInterpolation)}static toJSON(A){let B=A.constructor,P;if(B.toJSON!==this.toJSON)P=B.toJSON(A);else{P={name:A.name,times:kw(A.times,Array),values:kw(A.values,Array)};let Q=A.getInterpolation();Q!==A.DefaultInterpolation&&(P.interpolation=Q)}return P.type=A.ValueTypeName,P}InterpolantFactoryMethodDiscrete(A){return new $E(this.times,this.values,this.getValueSize(),A)}InterpolantFactoryMethodLinear(A){return new tg(this.times,this.values,this.getValueSize(),A)}InterpolantFactoryMethodSmooth(A){return new _E(this.times,this.values,this.getValueSize(),A)}setInterpolation(A){let B;switch(A){case GD:B=this.InterpolantFactoryMethodDiscrete;break;case wE:B=this.InterpolantFactoryMethodLinear;break;case _g:B=this.InterpolantFactoryMethodSmooth;break}if(B===void 0){let P="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(A!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(P);return console.warn("THREE.KeyframeTrack:",P),this}return this.createInterpolant=B,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return GD;case this.InterpolantFactoryMethodLinear:return wE;case this.InterpolantFactoryMethodSmooth:return _g}}getValueSize(){return this.values.length/this.times.length}shift(A){if(A!==0){let B=this.times;for(let P=0,Q=B.length;P!==Q;++P)B[P]+=A}return this}scale(A){if(A!==1){let B=this.times;for(let P=0,Q=B.length;P!==Q;++P)B[P]*=A}return this}trim(A,B){let P=this.times,Q=P.length,D=0,g=Q-1;for(;D!==Q&&P[D]<A;)++D;for(;g!==-1&&P[g]>B;)--g;if(++g,D!==0||g!==Q){D>=g&&(g=Math.max(g,1),D=g-1);let E=this.getValueSize();this.times=P.slice(D,g),this.values=this.values.slice(D*E,g*E)}return this}validate(){let A=!0,B=this.getValueSize();B-Math.floor(B)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),A=!1);let P=this.times,Q=this.values,D=P.length;D===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),A=!1);let g=null;for(let E=0;E!==D;E++){let e=P[E];if(typeof e=="number"&&isNaN(e)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,E,e),A=!1;break}if(g!==null&&g>e){console.error("THREE.KeyframeTrack: Out of order keys.",this,E,e,g),A=!1;break}g=e}if(Q!==void 0&&Hc(Q))for(let E=0,e=Q.length;E!==e;++E){let C=Q[E];if(isNaN(C)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,E,C),A=!1;break}}return A}optimize(){let A=this.times.slice(),B=this.values.slice(),P=this.getValueSize(),Q=this.getInterpolation()===_g,D=A.length-1,g=1;for(let E=1;E<D;++E){let e=!1,C=A[E],t=A[E+1];if(C!==t&&(E!==1||C!==A[0]))if(Q)e=!0;else{let o=E*P,s=o-P,n=o+P;for(let i=0;i!==P;++i){let I=B[o+i];if(I!==B[s+i]||I!==B[n+i]){e=!0;break}}}if(e){if(E!==g){A[g]=A[E];let o=E*P,s=g*P;for(let n=0;n!==P;++n)B[s+n]=B[o+n]}++g}}if(D>0){A[g]=A[D];for(let E=D*P,e=g*P,C=0;C!==P;++C)B[e+C]=B[E+C];++g}return g!==A.length?(this.times=A.slice(0,g),this.values=B.slice(0,g*P)):(this.times=A,this.values=B),this}clone(){let A=this.times.slice(),B=this.values.slice(),P=this.constructor,Q=new P(this.name,A,B);return Q.createInterpolant=this.createInterpolant,Q}};FP.prototype.ValueTypeName="";FP.prototype.TimeBufferType=Float32Array;FP.prototype.ValueBufferType=Float32Array;FP.prototype.DefaultInterpolation=wE;var hQ=class extends FP{constructor(A,B,P){super(A,B,P)}};hQ.prototype.ValueTypeName="bool";hQ.prototype.ValueBufferType=Array;hQ.prototype.DefaultInterpolation=GD;hQ.prototype.InterpolantFactoryMethodLinear=void 0;hQ.prototype.InterpolantFactoryMethodSmooth=void 0;var og=class extends FP{constructor(A,B,P,Q){super(A,B,P,Q)}};og.prototype.ValueTypeName="color";var Cw=class extends FP{constructor(A,B,P,Q){super(A,B,P,Q)}};Cw.prototype.ValueTypeName="number";var Ae=class extends ew{constructor(A,B,P,Q){super(A,B,P,Q)}interpolate_(A,B,P,Q){let D=this.resultBuffer,g=this.sampleValues,E=this.valueSize,e=(P-B)/(Q-B),C=A*E;for(let t=C+E;C!==t;C+=4)PP.slerpFlat(D,0,g,C-E,g,C,e);return D}},tw=class extends FP{constructor(A,B,P,Q){super(A,B,P,Q)}InterpolantFactoryMethodLinear(A){return new Ae(this.times,this.values,this.getValueSize(),A)}};tw.prototype.ValueTypeName="quaternion";tw.prototype.InterpolantFactoryMethodSmooth=void 0;var IQ=class extends FP{constructor(A,B,P){super(A,B,P)}};IQ.prototype.ValueTypeName="string";IQ.prototype.ValueBufferType=Array;IQ.prototype.DefaultInterpolation=GD;IQ.prototype.InterpolantFactoryMethodLinear=void 0;IQ.prototype.InterpolantFactoryMethodSmooth=void 0;var ow=class extends FP{constructor(A,B,P,Q){super(A,B,P,Q)}};ow.prototype.ValueTypeName="vector";var sw=class{constructor(A="",B=-1,P=[],Q=gC){this.name=A,this.tracks=P,this.duration=B,this.blendMode=Q,this.uuid=zP(),this.userData={},this.duration<0&&this.resetDuration()}static parse(A){let B=[],P=A.tracks,Q=1/(A.fps||1);for(let g=0,E=P.length;g!==E;++g)B.push(sF(P[g]).scale(Q));let D=new this(A.name,A.duration,B,A.blendMode);return D.uuid=A.uuid,D.userData=JSON.parse(A.userData||"{}"),D}static toJSON(A){let B=[],P=A.tracks,Q={name:A.name,duration:A.duration,tracks:B,uuid:A.uuid,blendMode:A.blendMode,userData:JSON.stringify(A.userData)};for(let D=0,g=P.length;D!==g;++D)B.push(FP.toJSON(P[D]));return Q}static CreateFromMorphTargetSequence(A,B,P,Q){let D=B.length,g=[];for(let E=0;E<D;E++){let e=[],C=[];e.push((E+D-1)%D,E,(E+1)%D),C.push(0,1,0);let t=Tc(e);e=vs(e,1,t),C=vs(C,1,t),!Q&&e[0]===0&&(e.push(D),C.push(C[0])),g.push(new Cw(".morphTargetInfluences["+B[E].name+"]",e,C).scale(1/P))}return new this(A,-1,g)}static findByName(A,B){let P=A;if(!Array.isArray(A)){let Q=A;P=Q.geometry&&Q.geometry.animations||Q.animations}for(let Q=0;Q<P.length;Q++)if(P[Q].name===B)return P[Q];return null}static CreateClipsFromMorphTargetSequences(A,B,P){let Q={},D=/^([\w-]*?)([\d]+)$/;for(let E=0,e=A.length;E<e;E++){let C=A[E],t=C.name.match(D);if(t&&t.length>1){let o=t[1],s=Q[o];s||(Q[o]=s=[]),s.push(C)}}let g=[];for(let E in Q)g.push(this.CreateFromMorphTargetSequence(E,Q[E],B,P));return g}static parseAnimation(A,B){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!A)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let P=function(o,s,n,i,I){if(n.length!==0){let h=[],c=[];On(n,h,c,i),h.length!==0&&I.push(new o(s,h,c))}},Q=[],D=A.name||"default",g=A.fps||30,E=A.blendMode,e=A.length||-1,C=A.hierarchy||[];for(let o=0;o<C.length;o++){let s=C[o].keys;if(!(!s||s.length===0))if(s[0].morphTargets){let n={},i;for(i=0;i<s.length;i++)if(s[i].morphTargets)for(let I=0;I<s[i].morphTargets.length;I++)n[s[i].morphTargets[I]]=-1;for(let I in n){let h=[],c=[];for(let r=0;r!==s[i].morphTargets.length;++r){let F=s[i];h.push(F.time),c.push(F.morphTarget===I?1:0)}Q.push(new Cw(".morphTargetInfluence["+I+"]",h,c))}e=n.length*g}else{let n=".bones["+B[o].name+"]";P(ow,n+".position",s,"pos",Q),P(tw,n+".quaternion",s,"rot",Q),P(ow,n+".scale",s,"scl",Q)}}return Q.length===0?null:new this(D,e,Q,E)}resetDuration(){let A=this.tracks,B=0;for(let P=0,Q=A.length;P!==Q;++P){let D=this.tracks[P];B=Math.max(B,D.times[D.times.length-1])}return this.duration=B,this}trim(){for(let A=0;A<this.tracks.length;A++)this.tracks[A].trim(0,this.duration);return this}validate(){let A=!0;for(let B=0;B<this.tracks.length;B++)A=A&&this.tracks[B].validate();return A}optimize(){for(let A=0;A<this.tracks.length;A++)this.tracks[A].optimize();return this}clone(){let A=[];for(let P=0;P<this.tracks.length;P++)A.push(this.tracks[P].clone());let B=new this.constructor(this.name,this.duration,A,this.blendMode);return B.userData=JSON.parse(JSON.stringify(this.userData)),B}toJSON(){return this.constructor.toJSON(this)}};function oF(w){switch(w.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Cw;case"vector":case"vector2":case"vector3":case"vector4":return ow;case"color":return og;case"quaternion":return tw;case"bool":case"boolean":return hQ;case"string":return IQ}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+w)}function sF(w){if(w.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let A=oF(w.type);if(w.times===void 0){let B=[],P=[];On(w.keys,B,P,"value"),w.times=B,w.values=P}return A.parse!==void 0?A.parse(w):new A(w.name,w.times,w.values,w.interpolation)}var QQ={enabled:!1,files:{},add:function(w,A){this.enabled!==!1&&(this.files[w]=A)},get:function(w){if(this.enabled!==!1)return this.files[w]},remove:function(w){delete this.files[w]},clear:function(){this.files={}}},sg=class{constructor(A,B,P){let Q=this,D=!1,g=0,E=0,e,C=[];this.onStart=void 0,this.onLoad=A,this.onProgress=B,this.onError=P,this.abortController=new AbortController,this.itemStart=function(t){E++,D===!1&&Q.onStart!==void 0&&Q.onStart(t,g,E),D=!0},this.itemEnd=function(t){g++,Q.onProgress!==void 0&&Q.onProgress(t,g,E),g===E&&(D=!1,Q.onLoad!==void 0&&Q.onLoad())},this.itemError=function(t){Q.onError!==void 0&&Q.onError(t)},this.resolveURL=function(t){return e?e(t):t},this.setURLModifier=function(t){return e=t,this},this.addHandler=function(t,o){return C.push(t,o),this},this.removeHandler=function(t){let o=C.indexOf(t);return o!==-1&&C.splice(o,2),this},this.getHandler=function(t){for(let o=0,s=C.length;o<s;o+=2){let n=C[o],i=C[o+1];if(n.global&&(n.lastIndex=0),n.test(t))return i}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Ln=new sg,QP=class{constructor(A){this.manager=A!==void 0?A:Ln,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(A,B){let P=this;return new Promise(function(Q,D){P.load(A,Q,B,D)})}parse(){}setCrossOrigin(A){return this.crossOrigin=A,this}setWithCredentials(A){return this.withCredentials=A,this}setPath(A){return this.path=A,this}setResourcePath(A){return this.resourcePath=A,this}setRequestHeader(A){return this.requestHeader=A,this}abort(){return this}};QP.DEFAULT_MATERIAL_NAME="__DEFAULT";var uQ={},Ys=class extends Error{constructor(A,B){super(A),this.response=B}},KP=class extends QP{constructor(A){super(A),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(A,B,P,Q){A===void 0&&(A=""),this.path!==void 0&&(A=this.path+A),A=this.manager.resolveURL(A);let D=QQ.get(`file:${A}`);if(D!==void 0)return this.manager.itemStart(A),setTimeout(()=>{B&&B(D),this.manager.itemEnd(A)},0),D;if(uQ[A]!==void 0){uQ[A].push({onLoad:B,onProgress:P,onError:Q});return}uQ[A]=[],uQ[A].push({onLoad:B,onProgress:P,onError:Q});let g=new Request(A,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),E=this.mimeType,e=this.responseType;fetch(g).then(C=>{if(C.status===200||C.status===0){if(C.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||C.body===void 0||C.body.getReader===void 0)return C;let t=uQ[A],o=C.body.getReader(),s=C.headers.get("X-File-Size")||C.headers.get("Content-Length"),n=s?parseInt(s):0,i=n!==0,I=0,h=new ReadableStream({start(c){r();function r(){o.read().then(({done:F,value:M})=>{if(F)c.close();else{I+=M.byteLength;let j=new ProgressEvent("progress",{lengthComputable:i,loaded:I,total:n});for(let U=0,d=t.length;U<d;U++){let p=t[U];p.onProgress&&p.onProgress(j)}c.enqueue(M),r()}},F=>{c.error(F)})}}});return new Response(h)}else throw new Ys(`fetch for "${C.url}" responded with ${C.status}: ${C.statusText}`,C)}).then(C=>{switch(e){case"arraybuffer":return C.arrayBuffer();case"blob":return C.blob();case"document":return C.text().then(t=>new DOMParser().parseFromString(t,E));case"json":return C.json();default:if(E==="")return C.text();{let o=/charset="?([^;"\s]*)"?/i.exec(E),s=o&&o[1]?o[1].toLowerCase():void 0,n=new TextDecoder(s);return C.arrayBuffer().then(i=>n.decode(i))}}}).then(C=>{QQ.add(`file:${A}`,C);let t=uQ[A];delete uQ[A];for(let o=0,s=t.length;o<s;o++){let n=t[o];n.onLoad&&n.onLoad(C)}}).catch(C=>{let t=uQ[A];if(t===void 0)throw this.manager.itemError(A),C;delete uQ[A];for(let o=0,s=t.length;o<s;o++){let n=t[o];n.onError&&n.onError(C)}this.manager.itemError(A)}).finally(()=>{this.manager.itemEnd(A)}),this.manager.itemStart(A)}setResponseType(A){return this.responseType=A,this}setMimeType(A){return this.mimeType=A,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},jt=class extends QP{constructor(A){super(A)}load(A,B,P,Q){let D=this,g=new KP(this.manager);g.setPath(this.path),g.setRequestHeader(this.requestHeader),g.setWithCredentials(this.withCredentials),g.load(A,function(E){try{B(D.parse(JSON.parse(E)))}catch(e){Q?Q(e):console.error(e),D.manager.itemError(A)}},P,Q)}parse(A){let B=[];for(let P=0;P<A.length;P++){let Q=sw.parse(A[P]);B.push(Q)}return B}},Rt=class extends QP{constructor(A){super(A)}load(A,B,P,Q){let D=this,g=[],E=new Ww,e=new KP(this.manager);e.setPath(this.path),e.setResponseType("arraybuffer"),e.setRequestHeader(this.requestHeader),e.setWithCredentials(D.withCredentials);let C=0;function t(o){e.load(A[o],function(s){let n=D.parse(s,!0);g[o]={width:n.width,height:n.height,format:n.format,mipmaps:n.mipmaps},C+=1,C===6&&(n.mipmapCount===1&&(E.minFilter=OB),E.image=g,E.format=n.format,E.needsUpdate=!0,B&&B(E))},P,Q)}if(Array.isArray(A))for(let o=0,s=A.length;o<s;++o)t(o);else e.load(A,function(o){let s=D.parse(o,!0);if(s.isCubemap){let n=s.mipmaps.length/s.mipmapCount;for(let i=0;i<n;i++){g[i]={mipmaps:[]};for(let I=0;I<s.mipmapCount;I++)g[i].mipmaps.push(s.mipmaps[i*s.mipmapCount+I]),g[i].format=s.format,g[i].width=s.width,g[i].height=s.height}E.image=g}else E.image.width=s.width,E.image.height=s.height,E.mipmaps=s.mipmaps;s.mipmapCount===1&&(E.minFilter=OB),E.format=s.format,E.needsUpdate=!0,B&&B(E)},P,Q);return E}},zD=new WeakMap,nw=class extends QP{constructor(A){super(A)}load(A,B,P,Q){this.path!==void 0&&(A=this.path+A),A=this.manager.resolveURL(A);let D=this,g=QQ.get(`image:${A}`);if(g!==void 0){if(g.complete===!0)D.manager.itemStart(A),setTimeout(function(){B&&B(g),D.manager.itemEnd(A)},0);else{let o=zD.get(g);o===void 0&&(o=[],zD.set(g,o)),o.push({onLoad:B,onError:Q})}return g}let E=LD("img");function e(){t(),B&&B(this);let o=zD.get(this)||[];for(let s=0;s<o.length;s++){let n=o[s];n.onLoad&&n.onLoad(this)}zD.delete(this),D.manager.itemEnd(A)}function C(o){t(),Q&&Q(o),QQ.remove(`image:${A}`);let s=zD.get(this)||[];for(let n=0;n<s.length;n++){let i=s[n];i.onError&&i.onError(o)}zD.delete(this),D.manager.itemError(A),D.manager.itemEnd(A)}function t(){E.removeEventListener("load",e,!1),E.removeEventListener("error",C,!1)}return E.addEventListener("load",e,!1),E.addEventListener("error",C,!1),A.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(E.crossOrigin=this.crossOrigin),QQ.add(`image:${A}`,E),D.manager.itemStart(A),E.src=A,E}},ut=class extends QP{constructor(A){super(A)}load(A,B,P,Q){let D=new gw;D.colorSpace=BP;let g=new nw(this.manager);g.setCrossOrigin(this.crossOrigin),g.setPath(this.path);let E=0;function e(C){g.load(A[C],function(t){D.images[C]=t,E++,E===6&&(D.needsUpdate=!0,B&&B(D))},void 0,Q)}for(let C=0;C<A.length;++C)e(C);return D}},xt=class extends QP{constructor(A){super(A)}load(A,B,P,Q){let D=this,g=new kP,E=new KP(this.manager);return E.setResponseType("arraybuffer"),E.setRequestHeader(this.requestHeader),E.setPath(this.path),E.setWithCredentials(D.withCredentials),E.load(A,function(e){let C;try{C=D.parse(e)}catch(t){if(Q!==void 0)Q(t);else{console.error(t);return}}C.image!==void 0?g.image=C.image:C.data!==void 0&&(g.image.width=C.width,g.image.height=C.height,g.image.data=C.data),g.wrapS=C.wrapS!==void 0?C.wrapS:IP,g.wrapT=C.wrapT!==void 0?C.wrapT:IP,g.magFilter=C.magFilter!==void 0?C.magFilter:OB,g.minFilter=C.minFilter!==void 0?C.minFilter:OB,g.anisotropy=C.anisotropy!==void 0?C.anisotropy:1,C.colorSpace!==void 0&&(g.colorSpace=C.colorSpace),C.flipY!==void 0&&(g.flipY=C.flipY),C.format!==void 0&&(g.format=C.format),C.type!==void 0&&(g.type=C.type),C.mipmaps!==void 0&&(g.mipmaps=C.mipmaps,g.minFilter=GP),C.mipmapCount===1&&(g.minFilter=OB),C.generateMipmaps!==void 0&&(g.generateMipmaps=C.generateMipmaps),g.needsUpdate=!0,B&&B(g,C)},P,Q),g}},zt=class extends QP{constructor(A){super(A)}load(A,B,P,Q){let D=new xB,g=new nw(this.manager);return g.setCrossOrigin(this.crossOrigin),g.setPath(this.path),g.load(A,function(E){D.image=E,D.needsUpdate=!0,B!==void 0&&B(D)},P,Q),D}},gQ=class extends cB{constructor(A,B=1){super(),this.isLight=!0,this.type="Light",this.color=new YA(A),this.intensity=B}dispose(){}copy(A,B){return super.copy(A,B),this.color.copy(A.color),this.intensity=A.intensity,this}toJSON(A){let B=super.toJSON(A);return B.object.color=this.color.getHex(),B.object.intensity=this.intensity,this.groundColor!==void 0&&(B.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(B.object.distance=this.distance),this.angle!==void 0&&(B.object.angle=this.angle),this.decay!==void 0&&(B.object.decay=this.decay),this.penumbra!==void 0&&(B.object.penumbra=this.penumbra),this.shadow!==void 0&&(B.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(B.object.target=this.target.uuid),B}},Be=class extends gQ{constructor(A,B,P){super(A,P),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(cB.DEFAULT_UP),this.updateMatrix(),this.groundColor=new YA(B)}copy(A,B){return super.copy(A,B),this.groundColor.copy(A.groundColor),this}},Hs=new ZA,o8=new Y,s8=new Y,Pe=class{constructor(A){this.camera=A,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new HA(512,512),this.mapType=JP,this.map=null,this.mapPass=null,this.matrix=new ZA,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new YQ,this._frameExtents=new HA(1,1),this._viewportCount=1,this._viewports=[new nB(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(A){let B=this.camera,P=this.matrix;o8.setFromMatrixPosition(A.matrixWorld),B.position.copy(o8),s8.setFromMatrixPosition(A.target.matrixWorld),B.lookAt(s8),B.updateMatrixWorld(),Hs.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Hs,B.coordinateSystem,B.reversedDepth),B.reversedDepth?P.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):P.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),P.multiply(Hs)}getViewport(A){return this._viewports[A]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(A){return this.camera=A.camera.clone(),this.intensity=A.intensity,this.bias=A.bias,this.radius=A.radius,this.autoUpdate=A.autoUpdate,this.needsUpdate=A.needsUpdate,this.normalBias=A.normalBias,this.blurSamples=A.blurSamples,this.mapSize.copy(A.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let A={};return this.intensity!==1&&(A.intensity=this.intensity),this.bias!==0&&(A.bias=this.bias),this.normalBias!==0&&(A.normalBias=this.normalBias),this.radius!==1&&(A.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(A.mapSize=this.mapSize.toArray()),A.camera=this.camera.toJSON(!1).object,delete A.camera.matrix,A}},Gs=class extends Pe{constructor(){super(new SB(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(A){let B=this.camera,P=Yw*2*A.angle*this.focus,Q=this.mapSize.width/this.mapSize.height*this.aspect,D=A.distance||B.far;(P!==B.fov||Q!==B.aspect||D!==B.far)&&(B.fov=P,B.aspect=Q,B.far=D,B.updateProjectionMatrix()),super.updateMatrices(A)}copy(A){return super.copy(A),this.focus=A.focus,this}},Qe=class extends gQ{constructor(A,B,P=0,Q=Math.PI/3,D=0,g=2){super(A,B),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(cB.DEFAULT_UP),this.updateMatrix(),this.target=new cB,this.distance=P,this.angle=Q,this.penumbra=D,this.decay=g,this.map=null,this.shadow=new Gs}get power(){return this.intensity*Math.PI}set power(A){this.intensity=A/Math.PI}dispose(){this.shadow.dispose()}copy(A,B){return super.copy(A,B),this.distance=A.distance,this.angle=A.angle,this.penumbra=A.penumbra,this.decay=A.decay,this.target=A.target.clone(),this.shadow=A.shadow.clone(),this}},n8=new ZA,Vg=new Y,Ts=new Y,Ns=class extends Pe{constructor(){super(new SB(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new HA(4,2),this._viewportCount=6,this._viewports=[new nB(2,1,1,1),new nB(0,1,1,1),new nB(3,1,1,1),new nB(1,1,1,1),new nB(3,0,1,1),new nB(1,0,1,1)],this._cubeDirections=[new Y(1,0,0),new Y(-1,0,0),new Y(0,0,1),new Y(0,0,-1),new Y(0,1,0),new Y(0,-1,0)],this._cubeUps=[new Y(0,1,0),new Y(0,1,0),new Y(0,1,0),new Y(0,1,0),new Y(0,0,1),new Y(0,0,-1)]}updateMatrices(A,B=0){let P=this.camera,Q=this.matrix,D=A.distance||P.far;D!==P.far&&(P.far=D,P.updateProjectionMatrix()),Vg.setFromMatrixPosition(A.matrixWorld),P.position.copy(Vg),Ts.copy(P.position),Ts.add(this._cubeDirections[B]),P.up.copy(this._cubeUps[B]),P.lookAt(Ts),P.updateMatrixWorld(),Q.makeTranslation(-Vg.x,-Vg.y,-Vg.z),n8.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),this._frustum.setFromProjectionMatrix(n8,P.coordinateSystem,P.reversedDepth)}},we=class extends gQ{constructor(A,B,P=0,Q=2){super(A,B),this.isPointLight=!0,this.type="PointLight",this.distance=P,this.decay=Q,this.shadow=new Ns}get power(){return this.intensity*4*Math.PI}set power(A){this.intensity=A/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(A,B){return super.copy(A,B),this.distance=A.distance,this.decay=A.decay,this.shadow=A.shadow.clone(),this}},Xw=class extends Ow{constructor(A=-1,B=1,P=1,Q=-1,D=.1,g=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=A,this.right=B,this.top=P,this.bottom=Q,this.near=D,this.far=g,this.updateProjectionMatrix()}copy(A,B){return super.copy(A,B),this.left=A.left,this.right=A.right,this.top=A.top,this.bottom=A.bottom,this.near=A.near,this.far=A.far,this.zoom=A.zoom,this.view=A.view===null?null:Object.assign({},A.view),this}setViewOffset(A,B,P,Q,D,g){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=A,this.view.fullHeight=B,this.view.offsetX=P,this.view.offsetY=Q,this.view.width=D,this.view.height=g,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let A=(this.right-this.left)/(2*this.zoom),B=(this.top-this.bottom)/(2*this.zoom),P=(this.right+this.left)/2,Q=(this.top+this.bottom)/2,D=P-A,g=P+A,E=Q+B,e=Q-B;if(this.view!==null&&this.view.enabled){let C=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;D+=C*this.view.offsetX,g=D+C*this.view.width,E-=t*this.view.offsetY,e=E-t*this.view.height}this.projectionMatrix.makeOrthographic(D,g,E,e,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(A){let B=super.toJSON(A);return B.object.zoom=this.zoom,B.object.left=this.left,B.object.right=this.right,B.object.top=this.top,B.object.bottom=this.bottom,B.object.near=this.near,B.object.far=this.far,this.view!==null&&(B.object.view=Object.assign({},this.view)),B}},Ss=class extends Pe{constructor(){super(new Xw(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},De=class extends gQ{constructor(A,B){super(A,B),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(cB.DEFAULT_UP),this.updateMatrix(),this.target=new cB,this.shadow=new Ss}dispose(){this.shadow.dispose()}copy(A){return super.copy(A),this.target=A.target.clone(),this.shadow=A.shadow.clone(),this}},ge=class extends gQ{constructor(A,B){super(A,B),this.isAmbientLight=!0,this.type="AmbientLight"}},Ee=class extends gQ{constructor(A,B,P=10,Q=10){super(A,B),this.isRectAreaLight=!0,this.type="RectAreaLight",this.width=P,this.height=Q}get power(){return this.intensity*this.width*this.height*Math.PI}set power(A){this.intensity=A/(this.width*this.height*Math.PI)}copy(A){return super.copy(A),this.width=A.width,this.height=A.height,this}toJSON(A){let B=super.toJSON(A);return B.object.width=this.width,B.object.height=this.height,B}},ee=class{constructor(){this.isSphericalHarmonics3=!0,this.coefficients=[];for(let A=0;A<9;A++)this.coefficients.push(new Y)}set(A){for(let B=0;B<9;B++)this.coefficients[B].copy(A[B]);return this}zero(){for(let A=0;A<9;A++)this.coefficients[A].set(0,0,0);return this}getAt(A,B){let P=A.x,Q=A.y,D=A.z,g=this.coefficients;return B.copy(g[0]).multiplyScalar(.282095),B.addScaledVector(g[1],.488603*Q),B.addScaledVector(g[2],.488603*D),B.addScaledVector(g[3],.488603*P),B.addScaledVector(g[4],1.092548*(P*Q)),B.addScaledVector(g[5],1.092548*(Q*D)),B.addScaledVector(g[6],.315392*(3*D*D-1)),B.addScaledVector(g[7],1.092548*(P*D)),B.addScaledVector(g[8],.546274*(P*P-Q*Q)),B}getIrradianceAt(A,B){let P=A.x,Q=A.y,D=A.z,g=this.coefficients;return B.copy(g[0]).multiplyScalar(.886227),B.addScaledVector(g[1],2*.511664*Q),B.addScaledVector(g[2],2*.511664*D),B.addScaledVector(g[3],2*.511664*P),B.addScaledVector(g[4],2*.429043*P*Q),B.addScaledVector(g[5],2*.429043*Q*D),B.addScaledVector(g[6],.743125*D*D-.247708),B.addScaledVector(g[7],2*.429043*P*D),B.addScaledVector(g[8],.429043*(P*P-Q*Q)),B}add(A){for(let B=0;B<9;B++)this.coefficients[B].add(A.coefficients[B]);return this}addScaledSH(A,B){for(let P=0;P<9;P++)this.coefficients[P].addScaledVector(A.coefficients[P],B);return this}scale(A){for(let B=0;B<9;B++)this.coefficients[B].multiplyScalar(A);return this}lerp(A,B){for(let P=0;P<9;P++)this.coefficients[P].lerp(A.coefficients[P],B);return this}equals(A){for(let B=0;B<9;B++)if(!this.coefficients[B].equals(A.coefficients[B]))return!1;return!0}copy(A){return this.set(A.coefficients)}clone(){return new this.constructor().copy(this)}fromArray(A,B=0){let P=this.coefficients;for(let Q=0;Q<9;Q++)P[Q].fromArray(A,B+Q*3);return this}toArray(A=[],B=0){let P=this.coefficients;for(let Q=0;Q<9;Q++)P[Q].toArray(A,B+Q*3);return A}static getBasisAt(A,B){let P=A.x,Q=A.y,D=A.z;B[0]=.282095,B[1]=.488603*Q,B[2]=.488603*D,B[3]=.488603*P,B[4]=1.092548*P*Q,B[5]=1.092548*Q*D,B[6]=.315392*(3*D*D-1),B[7]=1.092548*P*D,B[8]=.546274*(P*P-Q*Q)}},Ce=class extends gQ{constructor(A=new ee,B=1){super(void 0,B),this.isLightProbe=!0,this.sh=A}copy(A){return super.copy(A),this.sh.copy(A.sh),this}fromJSON(A){return this.intensity=A.intensity,this.sh.fromArray(A.sh),this}toJSON(A){let B=super.toJSON(A);return B.object.sh=this.sh.toArray(),B}},te=class w extends QP{constructor(A){super(A),this.textures={}}load(A,B,P,Q){let D=this,g=new KP(D.manager);g.setPath(D.path),g.setRequestHeader(D.requestHeader),g.setWithCredentials(D.withCredentials),g.load(A,function(E){try{B(D.parse(JSON.parse(E)))}catch(e){Q?Q(e):console.error(e),D.manager.itemError(A)}},P,Q)}parse(A){let B=this.textures;function P(D){return B[D]===void 0&&console.warn("THREE.MaterialLoader: Undefined texture",D),B[D]}let Q=this.createMaterialFromType(A.type);if(A.uuid!==void 0&&(Q.uuid=A.uuid),A.name!==void 0&&(Q.name=A.name),A.color!==void 0&&Q.color!==void 0&&Q.color.setHex(A.color),A.roughness!==void 0&&(Q.roughness=A.roughness),A.metalness!==void 0&&(Q.metalness=A.metalness),A.sheen!==void 0&&(Q.sheen=A.sheen),A.sheenColor!==void 0&&(Q.sheenColor=new YA().setHex(A.sheenColor)),A.sheenRoughness!==void 0&&(Q.sheenRoughness=A.sheenRoughness),A.emissive!==void 0&&Q.emissive!==void 0&&Q.emissive.setHex(A.emissive),A.specular!==void 0&&Q.specular!==void 0&&Q.specular.setHex(A.specular),A.specularIntensity!==void 0&&(Q.specularIntensity=A.specularIntensity),A.specularColor!==void 0&&Q.specularColor!==void 0&&Q.specularColor.setHex(A.specularColor),A.shininess!==void 0&&(Q.shininess=A.shininess),A.clearcoat!==void 0&&(Q.clearcoat=A.clearcoat),A.clearcoatRoughness!==void 0&&(Q.clearcoatRoughness=A.clearcoatRoughness),A.dispersion!==void 0&&(Q.dispersion=A.dispersion),A.iridescence!==void 0&&(Q.iridescence=A.iridescence),A.iridescenceIOR!==void 0&&(Q.iridescenceIOR=A.iridescenceIOR),A.iridescenceThicknessRange!==void 0&&(Q.iridescenceThicknessRange=A.iridescenceThicknessRange),A.transmission!==void 0&&(Q.transmission=A.transmission),A.thickness!==void 0&&(Q.thickness=A.thickness),A.attenuationDistance!==void 0&&(Q.attenuationDistance=A.attenuationDistance),A.attenuationColor!==void 0&&Q.attenuationColor!==void 0&&Q.attenuationColor.setHex(A.attenuationColor),A.anisotropy!==void 0&&(Q.anisotropy=A.anisotropy),A.anisotropyRotation!==void 0&&(Q.anisotropyRotation=A.anisotropyRotation),A.fog!==void 0&&(Q.fog=A.fog),A.flatShading!==void 0&&(Q.flatShading=A.flatShading),A.blending!==void 0&&(Q.blending=A.blending),A.combine!==void 0&&(Q.combine=A.combine),A.side!==void 0&&(Q.side=A.side),A.shadowSide!==void 0&&(Q.shadowSide=A.shadowSide),A.opacity!==void 0&&(Q.opacity=A.opacity),A.transparent!==void 0&&(Q.transparent=A.transparent),A.alphaTest!==void 0&&(Q.alphaTest=A.alphaTest),A.alphaHash!==void 0&&(Q.alphaHash=A.alphaHash),A.depthFunc!==void 0&&(Q.depthFunc=A.depthFunc),A.depthTest!==void 0&&(Q.depthTest=A.depthTest),A.depthWrite!==void 0&&(Q.depthWrite=A.depthWrite),A.colorWrite!==void 0&&(Q.colorWrite=A.colorWrite),A.blendSrc!==void 0&&(Q.blendSrc=A.blendSrc),A.blendDst!==void 0&&(Q.blendDst=A.blendDst),A.blendEquation!==void 0&&(Q.blendEquation=A.blendEquation),A.blendSrcAlpha!==void 0&&(Q.blendSrcAlpha=A.blendSrcAlpha),A.blendDstAlpha!==void 0&&(Q.blendDstAlpha=A.blendDstAlpha),A.blendEquationAlpha!==void 0&&(Q.blendEquationAlpha=A.blendEquationAlpha),A.blendColor!==void 0&&Q.blendColor!==void 0&&Q.blendColor.setHex(A.blendColor),A.blendAlpha!==void 0&&(Q.blendAlpha=A.blendAlpha),A.stencilWriteMask!==void 0&&(Q.stencilWriteMask=A.stencilWriteMask),A.stencilFunc!==void 0&&(Q.stencilFunc=A.stencilFunc),A.stencilRef!==void 0&&(Q.stencilRef=A.stencilRef),A.stencilFuncMask!==void 0&&(Q.stencilFuncMask=A.stencilFuncMask),A.stencilFail!==void 0&&(Q.stencilFail=A.stencilFail),A.stencilZFail!==void 0&&(Q.stencilZFail=A.stencilZFail),A.stencilZPass!==void 0&&(Q.stencilZPass=A.stencilZPass),A.stencilWrite!==void 0&&(Q.stencilWrite=A.stencilWrite),A.wireframe!==void 0&&(Q.wireframe=A.wireframe),A.wireframeLinewidth!==void 0&&(Q.wireframeLinewidth=A.wireframeLinewidth),A.wireframeLinecap!==void 0&&(Q.wireframeLinecap=A.wireframeLinecap),A.wireframeLinejoin!==void 0&&(Q.wireframeLinejoin=A.wireframeLinejoin),A.rotation!==void 0&&(Q.rotation=A.rotation),A.linewidth!==void 0&&(Q.linewidth=A.linewidth),A.dashSize!==void 0&&(Q.dashSize=A.dashSize),A.gapSize!==void 0&&(Q.gapSize=A.gapSize),A.scale!==void 0&&(Q.scale=A.scale),A.polygonOffset!==void 0&&(Q.polygonOffset=A.polygonOffset),A.polygonOffsetFactor!==void 0&&(Q.polygonOffsetFactor=A.polygonOffsetFactor),A.polygonOffsetUnits!==void 0&&(Q.polygonOffsetUnits=A.polygonOffsetUnits),A.dithering!==void 0&&(Q.dithering=A.dithering),A.alphaToCoverage!==void 0&&(Q.alphaToCoverage=A.alphaToCoverage),A.premultipliedAlpha!==void 0&&(Q.premultipliedAlpha=A.premultipliedAlpha),A.forceSinglePass!==void 0&&(Q.forceSinglePass=A.forceSinglePass),A.visible!==void 0&&(Q.visible=A.visible),A.toneMapped!==void 0&&(Q.toneMapped=A.toneMapped),A.userData!==void 0&&(Q.userData=A.userData),A.vertexColors!==void 0&&(typeof A.vertexColors=="number"?Q.vertexColors=A.vertexColors>0:Q.vertexColors=A.vertexColors),A.uniforms!==void 0)for(let D in A.uniforms){let g=A.uniforms[D];switch(Q.uniforms[D]={},g.type){case"t":Q.uniforms[D].value=P(g.value);break;case"c":Q.uniforms[D].value=new YA().setHex(g.value);break;case"v2":Q.uniforms[D].value=new HA().fromArray(g.value);break;case"v3":Q.uniforms[D].value=new Y().fromArray(g.value);break;case"v4":Q.uniforms[D].value=new nB().fromArray(g.value);break;case"m3":Q.uniforms[D].value=new PB().fromArray(g.value);break;case"m4":Q.uniforms[D].value=new ZA().fromArray(g.value);break;default:Q.uniforms[D].value=g.value}}if(A.defines!==void 0&&(Q.defines=A.defines),A.vertexShader!==void 0&&(Q.vertexShader=A.vertexShader),A.fragmentShader!==void 0&&(Q.fragmentShader=A.fragmentShader),A.glslVersion!==void 0&&(Q.glslVersion=A.glslVersion),A.extensions!==void 0)for(let D in A.extensions)Q.extensions[D]=A.extensions[D];if(A.lights!==void 0&&(Q.lights=A.lights),A.clipping!==void 0&&(Q.clipping=A.clipping),A.size!==void 0&&(Q.size=A.size),A.sizeAttenuation!==void 0&&(Q.sizeAttenuation=A.sizeAttenuation),A.map!==void 0&&(Q.map=P(A.map)),A.matcap!==void 0&&(Q.matcap=P(A.matcap)),A.alphaMap!==void 0&&(Q.alphaMap=P(A.alphaMap)),A.bumpMap!==void 0&&(Q.bumpMap=P(A.bumpMap)),A.bumpScale!==void 0&&(Q.bumpScale=A.bumpScale),A.normalMap!==void 0&&(Q.normalMap=P(A.normalMap)),A.normalMapType!==void 0&&(Q.normalMapType=A.normalMapType),A.normalScale!==void 0){let D=A.normalScale;Array.isArray(D)===!1&&(D=[D,D]),Q.normalScale=new HA().fromArray(D)}return A.displacementMap!==void 0&&(Q.displacementMap=P(A.displacementMap)),A.displacementScale!==void 0&&(Q.displacementScale=A.displacementScale),A.displacementBias!==void 0&&(Q.displacementBias=A.displacementBias),A.roughnessMap!==void 0&&(Q.roughnessMap=P(A.roughnessMap)),A.metalnessMap!==void 0&&(Q.metalnessMap=P(A.metalnessMap)),A.emissiveMap!==void 0&&(Q.emissiveMap=P(A.emissiveMap)),A.emissiveIntensity!==void 0&&(Q.emissiveIntensity=A.emissiveIntensity),A.specularMap!==void 0&&(Q.specularMap=P(A.specularMap)),A.specularIntensityMap!==void 0&&(Q.specularIntensityMap=P(A.specularIntensityMap)),A.specularColorMap!==void 0&&(Q.specularColorMap=P(A.specularColorMap)),A.envMap!==void 0&&(Q.envMap=P(A.envMap)),A.envMapRotation!==void 0&&Q.envMapRotation.fromArray(A.envMapRotation),A.envMapIntensity!==void 0&&(Q.envMapIntensity=A.envMapIntensity),A.reflectivity!==void 0&&(Q.reflectivity=A.reflectivity),A.refractionRatio!==void 0&&(Q.refractionRatio=A.refractionRatio),A.lightMap!==void 0&&(Q.lightMap=P(A.lightMap)),A.lightMapIntensity!==void 0&&(Q.lightMapIntensity=A.lightMapIntensity),A.aoMap!==void 0&&(Q.aoMap=P(A.aoMap)),A.aoMapIntensity!==void 0&&(Q.aoMapIntensity=A.aoMapIntensity),A.gradientMap!==void 0&&(Q.gradientMap=P(A.gradientMap)),A.clearcoatMap!==void 0&&(Q.clearcoatMap=P(A.clearcoatMap)),A.clearcoatRoughnessMap!==void 0&&(Q.clearcoatRoughnessMap=P(A.clearcoatRoughnessMap)),A.clearcoatNormalMap!==void 0&&(Q.clearcoatNormalMap=P(A.clearcoatNormalMap)),A.clearcoatNormalScale!==void 0&&(Q.clearcoatNormalScale=new HA().fromArray(A.clearcoatNormalScale)),A.iridescenceMap!==void 0&&(Q.iridescenceMap=P(A.iridescenceMap)),A.iridescenceThicknessMap!==void 0&&(Q.iridescenceThicknessMap=P(A.iridescenceThicknessMap)),A.transmissionMap!==void 0&&(Q.transmissionMap=P(A.transmissionMap)),A.thicknessMap!==void 0&&(Q.thicknessMap=P(A.thicknessMap)),A.anisotropyMap!==void 0&&(Q.anisotropyMap=P(A.anisotropyMap)),A.sheenColorMap!==void 0&&(Q.sheenColorMap=P(A.sheenColorMap)),A.sheenRoughnessMap!==void 0&&(Q.sheenRoughnessMap=P(A.sheenRoughnessMap)),Q}setTextures(A){return this.textures=A,this}createMaterialFromType(A){return w.createMaterialFromType(A)}static createMaterialFromType(A){let B={ShadowMaterial:WE,SpriteMaterial:KD,RawShaderMaterial:mE,ShaderMaterial:CP,PointsMaterial:XD,MeshPhysicalMaterial:bE,MeshStandardMaterial:Eg,MeshPhongMaterial:KE,MeshToonMaterial:JE,MeshNormalMaterial:XE,MeshLambertMaterial:VE,MeshDepthMaterial:eg,MeshDistanceMaterial:Cg,MeshBasicMaterial:wQ,MeshMatcapMaterial:ZE,LineDashedMaterial:qE,LineBasicMaterial:AP,Material:mB};return new B[A]}},ng=class{static extractUrlBase(A){let B=A.lastIndexOf("/");return B===-1?"./":A.slice(0,B+1)}static resolveURL(A,B){return typeof A!="string"||A===""?"":(/^https?:\/\//i.test(B)&&/^\//.test(A)&&(B=B.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(A)||/^data:.*,.*$/i.test(A)||/^blob:.*$/i.test(A)?A:B+A)}},oe=class extends QB{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(A){return super.copy(A),this.instanceCount=A.instanceCount,this}toJSON(){let A=super.toJSON();return A.instanceCount=this.instanceCount,A.isInstancedBufferGeometry=!0,A}},se=class extends QP{constructor(A){super(A)}load(A,B,P,Q){let D=this,g=new KP(D.manager);g.setPath(D.path),g.setRequestHeader(D.requestHeader),g.setWithCredentials(D.withCredentials),g.load(A,function(E){try{B(D.parse(JSON.parse(E)))}catch(e){Q?Q(e):console.error(e),D.manager.itemError(A)}},P,Q)}parse(A){let B={},P={};function Q(n,i){if(B[i]!==void 0)return B[i];let h=n.interleavedBuffers[i],c=D(n,h.buffer),r=pD(h.type,c),F=new yw(r,h.stride);return F.uuid=h.uuid,B[i]=F,F}function D(n,i){if(P[i]!==void 0)return P[i];let h=n.arrayBuffers[i],c=new Uint32Array(h).buffer;return P[i]=c,c}let g=A.isInstancedBufferGeometry?new oe:new QB,E=A.data.index;if(E!==void 0){let n=pD(E.type,E.array);g.setIndex(new hB(n,1))}let e=A.data.attributes;for(let n in e){let i=e[n],I;if(i.isInterleavedBufferAttribute){let h=Q(A.data,i.data);I=new Ew(h,i.itemSize,i.offset,i.normalized)}else{let h=pD(i.type,i.array),c=i.isInstancedBufferAttribute?vQ:hB;I=new c(h,i.itemSize,i.normalized)}i.name!==void 0&&(I.name=i.name),i.usage!==void 0&&I.setUsage(i.usage),g.setAttribute(n,I)}let C=A.data.morphAttributes;if(C)for(let n in C){let i=C[n],I=[];for(let h=0,c=i.length;h<c;h++){let r=i[h],F;if(r.isInterleavedBufferAttribute){let M=Q(A.data,r.data);F=new Ew(M,r.itemSize,r.offset,r.normalized)}else{let M=pD(r.type,r.array);F=new hB(M,r.itemSize,r.normalized)}r.name!==void 0&&(F.name=r.name),I.push(F)}g.morphAttributes[n]=I}A.data.morphTargetsRelative&&(g.morphTargetsRelative=!0);let o=A.data.groups||A.data.drawcalls||A.data.offsets;if(o!==void 0)for(let n=0,i=o.length;n!==i;++n){let I=o[n];g.addGroup(I.start,I.count,I.materialIndex)}let s=A.data.boundingSphere;return s!==void 0&&(g.boundingSphere=new LB().fromJSON(s)),A.name&&(g.name=A.name),A.userData&&(g.userData=A.userData),g}},kt=class extends QP{constructor(A){super(A)}load(A,B,P,Q){let D=this,g=this.path===""?ng.extractUrlBase(A):this.path;this.resourcePath=this.resourcePath||g;let E=new KP(this.manager);E.setPath(this.path),E.setRequestHeader(this.requestHeader),E.setWithCredentials(this.withCredentials),E.load(A,function(e){let C=null;try{C=JSON.parse(e)}catch(o){Q!==void 0&&Q(o),console.error("THREE:ObjectLoader: Can't parse "+A+".",o.message);return}let t=C.metadata;if(t===void 0||t.type===void 0||t.type.toLowerCase()==="geometry"){Q!==void 0&&Q(new Error("THREE.ObjectLoader: Can't load "+A)),console.error("THREE.ObjectLoader: Can't load "+A);return}D.parse(C,B)},P,Q)}async loadAsync(A,B){let P=this,Q=this.path===""?ng.extractUrlBase(A):this.path;this.resourcePath=this.resourcePath||Q;let D=new KP(this.manager);D.setPath(this.path),D.setRequestHeader(this.requestHeader),D.setWithCredentials(this.withCredentials);let g=await D.loadAsync(A,B),E=JSON.parse(g),e=E.metadata;if(e===void 0||e.type===void 0||e.type.toLowerCase()==="geometry")throw new Error("THREE.ObjectLoader: Can't load "+A);return await P.parseAsync(E)}parse(A,B){let P=this.parseAnimations(A.animations),Q=this.parseShapes(A.shapes),D=this.parseGeometries(A.geometries,Q),g=this.parseImages(A.images,function(){B!==void 0&&B(C)}),E=this.parseTextures(A.textures,g),e=this.parseMaterials(A.materials,E),C=this.parseObject(A.object,D,e,E,P),t=this.parseSkeletons(A.skeletons,C);if(this.bindSkeletons(C,t),this.bindLightTargets(C),B!==void 0){let o=!1;for(let s in g)if(g[s].data instanceof HTMLImageElement){o=!0;break}o===!1&&B(C)}return C}async parseAsync(A){let B=this.parseAnimations(A.animations),P=this.parseShapes(A.shapes),Q=this.parseGeometries(A.geometries,P),D=await this.parseImagesAsync(A.images),g=this.parseTextures(A.textures,D),E=this.parseMaterials(A.materials,g),e=this.parseObject(A.object,Q,E,g,B),C=this.parseSkeletons(A.skeletons,e);return this.bindSkeletons(e,C),this.bindLightTargets(e),e}parseShapes(A){let B={};if(A!==void 0)for(let P=0,Q=A.length;P<Q;P++){let D=new iQ().fromJSON(A[P]);B[D.uuid]=D}return B}parseSkeletons(A,B){let P={},Q={};if(B.traverse(function(D){D.isBone&&(Q[D.uuid]=D)}),A!==void 0)for(let D=0,g=A.length;D<g;D++){let E=new iE().fromJSON(A[D],Q);P[E.uuid]=E}return P}parseGeometries(A,B){let P={};if(A!==void 0){let Q=new se;for(let D=0,g=A.length;D<g;D++){let E,e=A[D];switch(e.type){case"BufferGeometry":case"InstancedBufferGeometry":E=Q.parse(e);break;default:e.type in t8?E=t8[e.type].fromJSON(e,B):console.warn(`THREE.ObjectLoader: Unsupported geometry type "${e.type}"`)}E.uuid=e.uuid,e.name!==void 0&&(E.name=e.name),e.userData!==void 0&&(E.userData=e.userData),P[e.uuid]=E}}return P}parseMaterials(A,B){let P={},Q={};if(A!==void 0){let D=new te;D.setTextures(B);for(let g=0,E=A.length;g<E;g++){let e=A[g];P[e.uuid]===void 0&&(P[e.uuid]=D.parse(e)),Q[e.uuid]=P[e.uuid]}}return Q}parseAnimations(A){let B={};if(A!==void 0)for(let P=0;P<A.length;P++){let Q=A[P],D=sw.parse(Q);B[D.uuid]=D}return B}parseImages(A,B){let P=this,Q={},D;function g(e){return P.manager.itemStart(e),D.load(e,function(){P.manager.itemEnd(e)},void 0,function(){P.manager.itemError(e),P.manager.itemEnd(e)})}function E(e){if(typeof e=="string"){let C=e,t=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(C)?C:P.resourcePath+C;return g(t)}else return e.data?{data:pD(e.type,e.data),width:e.width,height:e.height}:null}if(A!==void 0&&A.length>0){let e=new sg(B);D=new nw(e),D.setCrossOrigin(this.crossOrigin);for(let C=0,t=A.length;C<t;C++){let o=A[C],s=o.url;if(Array.isArray(s)){let n=[];for(let i=0,I=s.length;i<I;i++){let h=s[i],c=E(h);c!==null&&(c instanceof HTMLImageElement?n.push(c):n.push(new kP(c.data,c.width,c.height)))}Q[o.uuid]=new PQ(n)}else{let n=E(o.url);Q[o.uuid]=new PQ(n)}}}return Q}async parseImagesAsync(A){let B=this,P={},Q;async function D(g){if(typeof g=="string"){let E=g,e=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(E)?E:B.resourcePath+E;return await Q.loadAsync(e)}else return g.data?{data:pD(g.type,g.data),width:g.width,height:g.height}:null}if(A!==void 0&&A.length>0){Q=new nw(this.manager),Q.setCrossOrigin(this.crossOrigin);for(let g=0,E=A.length;g<E;g++){let e=A[g],C=e.url;if(Array.isArray(C)){let t=[];for(let o=0,s=C.length;o<s;o++){let n=C[o],i=await D(n);i!==null&&(i instanceof HTMLImageElement?t.push(i):t.push(new kP(i.data,i.width,i.height)))}P[e.uuid]=new PQ(t)}else{let t=await D(e.url);P[e.uuid]=new PQ(t)}}}return P}parseTextures(A,B){function P(D,g){return typeof D=="number"?D:(console.warn("THREE.ObjectLoader.parseTexture: Constant should be in numeric form.",D),g[D])}let Q={};if(A!==void 0)for(let D=0,g=A.length;D<g;D++){let E=A[D];E.image===void 0&&console.warn('THREE.ObjectLoader: No "image" specified for',E.uuid),B[E.image]===void 0&&console.warn("THREE.ObjectLoader: Undefined image",E.image);let e=B[E.image],C=e.data,t;Array.isArray(C)?(t=new gw,C.length===6&&(t.needsUpdate=!0)):(C&&C.data?t=new kP:t=new xB,C&&(t.needsUpdate=!0)),t.source=e,t.uuid=E.uuid,E.name!==void 0&&(t.name=E.name),E.mapping!==void 0&&(t.mapping=P(E.mapping,nF)),E.channel!==void 0&&(t.channel=E.channel),E.offset!==void 0&&t.offset.fromArray(E.offset),E.repeat!==void 0&&t.repeat.fromArray(E.repeat),E.center!==void 0&&t.center.fromArray(E.center),E.rotation!==void 0&&(t.rotation=E.rotation),E.wrap!==void 0&&(t.wrapS=P(E.wrap[0],i8),t.wrapT=P(E.wrap[1],i8)),E.format!==void 0&&(t.format=E.format),E.internalFormat!==void 0&&(t.internalFormat=E.internalFormat),E.type!==void 0&&(t.type=E.type),E.colorSpace!==void 0&&(t.colorSpace=E.colorSpace),E.minFilter!==void 0&&(t.minFilter=P(E.minFilter,c8)),E.magFilter!==void 0&&(t.magFilter=P(E.magFilter,c8)),E.anisotropy!==void 0&&(t.anisotropy=E.anisotropy),E.flipY!==void 0&&(t.flipY=E.flipY),E.generateMipmaps!==void 0&&(t.generateMipmaps=E.generateMipmaps),E.premultiplyAlpha!==void 0&&(t.premultiplyAlpha=E.premultiplyAlpha),E.unpackAlignment!==void 0&&(t.unpackAlignment=E.unpackAlignment),E.compareFunction!==void 0&&(t.compareFunction=E.compareFunction),E.userData!==void 0&&(t.userData=E.userData),Q[E.uuid]=t}return Q}parseObject(A,B,P,Q,D){let g;function E(s){return B[s]===void 0&&console.warn("THREE.ObjectLoader: Undefined geometry",s),B[s]}function e(s){if(s!==void 0){if(Array.isArray(s)){let n=[];for(let i=0,I=s.length;i<I;i++){let h=s[i];P[h]===void 0&&console.warn("THREE.ObjectLoader: Undefined material",h),n.push(P[h])}return n}return P[s]===void 0&&console.warn("THREE.ObjectLoader: Undefined material",s),P[s]}}function C(s){return Q[s]===void 0&&console.warn("THREE.ObjectLoader: Undefined texture",s),Q[s]}let t,o;switch(A.type){case"Scene":g=new tE,A.background!==void 0&&(Number.isInteger(A.background)?g.background=new YA(A.background):g.background=C(A.background)),A.environment!==void 0&&(g.environment=C(A.environment)),A.fog!==void 0&&(A.fog.type==="Fog"?g.fog=new CE(A.fog.color,A.fog.near,A.fog.far):A.fog.type==="FogExp2"&&(g.fog=new eE(A.fog.color,A.fog.density)),A.fog.name!==""&&(g.fog.name=A.fog.name)),A.backgroundBlurriness!==void 0&&(g.backgroundBlurriness=A.backgroundBlurriness),A.backgroundIntensity!==void 0&&(g.backgroundIntensity=A.backgroundIntensity),A.backgroundRotation!==void 0&&g.backgroundRotation.fromArray(A.backgroundRotation),A.environmentIntensity!==void 0&&(g.environmentIntensity=A.environmentIntensity),A.environmentRotation!==void 0&&g.environmentRotation.fromArray(A.environmentRotation);break;case"PerspectiveCamera":g=new SB(A.fov,A.aspect,A.near,A.far),A.focus!==void 0&&(g.focus=A.focus),A.zoom!==void 0&&(g.zoom=A.zoom),A.filmGauge!==void 0&&(g.filmGauge=A.filmGauge),A.filmOffset!==void 0&&(g.filmOffset=A.filmOffset),A.view!==void 0&&(g.view=Object.assign({},A.view));break;case"OrthographicCamera":g=new Xw(A.left,A.right,A.top,A.bottom,A.near,A.far),A.zoom!==void 0&&(g.zoom=A.zoom),A.view!==void 0&&(g.view=Object.assign({},A.view));break;case"AmbientLight":g=new ge(A.color,A.intensity);break;case"DirectionalLight":g=new De(A.color,A.intensity),g.target=A.target||"";break;case"PointLight":g=new we(A.color,A.intensity,A.distance,A.decay);break;case"RectAreaLight":g=new Ee(A.color,A.intensity,A.width,A.height);break;case"SpotLight":g=new Qe(A.color,A.intensity,A.distance,A.angle,A.penumbra,A.decay),g.target=A.target||"";break;case"HemisphereLight":g=new Be(A.color,A.groundColor,A.intensity);break;case"LightProbe":g=new Ce().fromJSON(A);break;case"SkinnedMesh":t=E(A.geometry),o=e(A.material),g=new nE(t,o),A.bindMode!==void 0&&(g.bindMode=A.bindMode),A.bindMatrix!==void 0&&g.bindMatrix.fromArray(A.bindMatrix),A.skeleton!==void 0&&(g.skeleton=A.skeleton);break;case"Mesh":t=E(A.geometry),o=e(A.material),g=new zB(t,o);break;case"InstancedMesh":t=E(A.geometry),o=e(A.material);let s=A.count,n=A.instanceMatrix,i=A.instanceColor;g=new cE(t,o,s),g.instanceMatrix=new vQ(new Float32Array(n.array),16),i!==void 0&&(g.instanceColor=new vQ(new Float32Array(i.array),i.itemSize));break;case"BatchedMesh":t=E(A.geometry),o=e(A.material),g=new IE(A.maxInstanceCount,A.maxVertexCount,A.maxIndexCount,o),g.geometry=t,g.perObjectFrustumCulled=A.perObjectFrustumCulled,g.sortObjects=A.sortObjects,g._drawRanges=A.drawRanges,g._reservedRanges=A.reservedRanges,g._geometryInfo=A.geometryInfo.map(I=>{let h=null,c=null;return I.boundingBox!==void 0&&(h=new WB().fromJSON(I.boundingBox)),I.boundingSphere!==void 0&&(c=new LB().fromJSON(I.boundingSphere)),{...I,boundingBox:h,boundingSphere:c}}),g._instanceInfo=A.instanceInfo,g._availableInstanceIds=A._availableInstanceIds,g._availableGeometryIds=A._availableGeometryIds,g._nextIndexStart=A.nextIndexStart,g._nextVertexStart=A.nextVertexStart,g._geometryCount=A.geometryCount,g._maxInstanceCount=A.maxInstanceCount,g._maxVertexCount=A.maxVertexCount,g._maxIndexCount=A.maxIndexCount,g._geometryInitialized=A.geometryInitialized,g._matricesTexture=C(A.matricesTexture.uuid),g._indirectTexture=C(A.indirectTexture.uuid),A.colorsTexture!==void 0&&(g._colorsTexture=C(A.colorsTexture.uuid)),A.boundingSphere!==void 0&&(g.boundingSphere=new LB().fromJSON(A.boundingSphere)),A.boundingBox!==void 0&&(g.boundingBox=new WB().fromJSON(A.boundingBox));break;case"LOD":g=new sE;break;case"Line":g=new DQ(E(A.geometry),e(A.material));break;case"LineLoop":g=new rE(E(A.geometry),e(A.material));break;case"LineSegments":g=new vP(E(A.geometry),e(A.material));break;case"PointCloud":case"Points":g=new FE(E(A.geometry),e(A.material));break;case"Sprite":g=new oE(e(A.material));break;case"Group":g=new zQ;break;case"Bone":g=new JD;break;default:g=new cB}if(g.uuid=A.uuid,A.name!==void 0&&(g.name=A.name),A.matrix!==void 0?(g.matrix.fromArray(A.matrix),A.matrixAutoUpdate!==void 0&&(g.matrixAutoUpdate=A.matrixAutoUpdate),g.matrixAutoUpdate&&g.matrix.decompose(g.position,g.quaternion,g.scale)):(A.position!==void 0&&g.position.fromArray(A.position),A.rotation!==void 0&&g.rotation.fromArray(A.rotation),A.quaternion!==void 0&&g.quaternion.fromArray(A.quaternion),A.scale!==void 0&&g.scale.fromArray(A.scale)),A.up!==void 0&&g.up.fromArray(A.up),A.castShadow!==void 0&&(g.castShadow=A.castShadow),A.receiveShadow!==void 0&&(g.receiveShadow=A.receiveShadow),A.shadow&&(A.shadow.intensity!==void 0&&(g.shadow.intensity=A.shadow.intensity),A.shadow.bias!==void 0&&(g.shadow.bias=A.shadow.bias),A.shadow.normalBias!==void 0&&(g.shadow.normalBias=A.shadow.normalBias),A.shadow.radius!==void 0&&(g.shadow.radius=A.shadow.radius),A.shadow.mapSize!==void 0&&g.shadow.mapSize.fromArray(A.shadow.mapSize),A.shadow.camera!==void 0&&(g.shadow.camera=this.parseObject(A.shadow.camera))),A.visible!==void 0&&(g.visible=A.visible),A.frustumCulled!==void 0&&(g.frustumCulled=A.frustumCulled),A.renderOrder!==void 0&&(g.renderOrder=A.renderOrder),A.userData!==void 0&&(g.userData=A.userData),A.layers!==void 0&&(g.layers.mask=A.layers),A.children!==void 0){let s=A.children;for(let n=0;n<s.length;n++)g.add(this.parseObject(s[n],B,P,Q,D))}if(A.animations!==void 0){let s=A.animations;for(let n=0;n<s.length;n++){let i=s[n];g.animations.push(D[i])}}if(A.type==="LOD"){A.autoUpdate!==void 0&&(g.autoUpdate=A.autoUpdate);let s=A.levels;for(let n=0;n<s.length;n++){let i=s[n],I=g.getObjectByProperty("uuid",i.object);I!==void 0&&g.addLevel(I,i.distance,i.hysteresis)}}return g}bindSkeletons(A,B){Object.keys(B).length!==0&&A.traverse(function(P){if(P.isSkinnedMesh===!0&&P.skeleton!==void 0){let Q=B[P.skeleton];Q===void 0?console.warn("THREE.ObjectLoader: No skeleton found with UUID:",P.skeleton):P.bind(Q,P.bindMatrix)}})}bindLightTargets(A){A.traverse(function(B){if(B.isDirectionalLight||B.isSpotLight){let P=B.target,Q=A.getObjectByProperty("uuid",P);Q!==void 0?B.target=Q:B.target=new cB}})}},nF={UVMapping:Ue,CubeReflectionMapping:MQ,CubeRefractionMapping:NQ,EquirectangularReflectionMapping:hg,EquirectangularRefractionMapping:Ig,CubeUVReflectionMapping:Vw},i8={RepeatWrapping:Qw,ClampToEdgeWrapping:IP,MirroredRepeatWrapping:YD},c8={NearestFilter:$B,NearestMipmapNearestFilter:Mo,NearestMipmapLinearFilter:Zw,LinearFilter:OB,LinearMipmapNearestFilter:rg,LinearMipmapLinearFilter:GP},Us=new WeakMap,dt=class extends QP{constructor(A){super(A),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(A){return this.options=A,this}load(A,B,P,Q){A===void 0&&(A=""),this.path!==void 0&&(A=this.path+A),A=this.manager.resolveURL(A);let D=this,g=QQ.get(`image-bitmap:${A}`);if(g!==void 0){if(D.manager.itemStart(A),g.then){g.then(C=>{if(Us.has(g)===!0)Q&&Q(Us.get(g)),D.manager.itemError(A),D.manager.itemEnd(A);else return B&&B(C),D.manager.itemEnd(A),C});return}return setTimeout(function(){B&&B(g),D.manager.itemEnd(A)},0),g}let E={};E.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",E.headers=this.requestHeader,E.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let e=fetch(A,E).then(function(C){return C.blob()}).then(function(C){return createImageBitmap(C,Object.assign(D.options,{colorSpaceConversion:"none"}))}).then(function(C){return QQ.add(`image-bitmap:${A}`,C),B&&B(C),D.manager.itemEnd(A),C}).catch(function(C){Q&&Q(C),Us.set(e,C),QQ.remove(`image-bitmap:${A}`),D.manager.itemError(A),D.manager.itemEnd(A)});QQ.add(`image-bitmap:${A}`,e),D.manager.itemStart(A)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},At,ig=class{static getContext(){return At===void 0&&(At=new(window.AudioContext||window.webkitAudioContext)),At}static setContext(A){At=A}},pt=class extends QP{constructor(A){super(A)}load(A,B,P,Q){let D=this,g=new KP(this.manager);g.setResponseType("arraybuffer"),g.setPath(this.path),g.setRequestHeader(this.requestHeader),g.setWithCredentials(this.withCredentials),g.load(A,function(e){try{let C=e.slice(0);ig.getContext().decodeAudioData(C,function(o){B(o)}).catch(E)}catch(C){E(C)}},P,Q);function E(e){Q?Q(e):console.error(e),D.manager.itemError(A)}}},h8=new ZA,I8=new ZA,lw=new ZA,vt=class{constructor(){this.type="StereoCamera",this.aspect=1,this.eyeSep=.064,this.cameraL=new SB,this.cameraL.layers.enable(1),this.cameraL.matrixAutoUpdate=!1,this.cameraR=new SB,this.cameraR.layers.enable(2),this.cameraR.matrixAutoUpdate=!1,this._cache={focus:null,fov:null,aspect:null,near:null,far:null,zoom:null,eyeSep:null}}update(A){let B=this._cache;if(B.focus!==A.focus||B.fov!==A.fov||B.aspect!==A.aspect*this.aspect||B.near!==A.near||B.far!==A.far||B.zoom!==A.zoom||B.eyeSep!==this.eyeSep){B.focus=A.focus,B.fov=A.fov,B.aspect=A.aspect*this.aspect,B.near=A.near,B.far=A.far,B.zoom=A.zoom,B.eyeSep=this.eyeSep,lw.copy(A.projectionMatrix);let Q=B.eyeSep/2,D=Q*B.near/B.focus,g=B.near*Math.tan(dw*B.fov*.5)/B.zoom,E,e;I8.elements[12]=-Q,h8.elements[12]=Q,E=-g*B.aspect+D,e=g*B.aspect+D,lw.elements[0]=2*B.near/(e-E),lw.elements[8]=(e+E)/(e-E),this.cameraL.projectionMatrix.copy(lw),E=-g*B.aspect-D,e=g*B.aspect-D,lw.elements[0]=2*B.near/(e-E),lw.elements[8]=(e+E)/(e-E),this.cameraR.projectionMatrix.copy(lw)}this.cameraL.matrixWorld.copy(A.matrixWorld).multiply(I8),this.cameraR.matrixWorld.copy(A.matrixWorld).multiply(h8)}},ne=class extends SB{constructor(A=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=A}},ie=class{constructor(A=!0){this.autoStart=A,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let A=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let B=performance.now();A=(B-this.oldTime)/1e3,this.oldTime=B,this.elapsedTime+=A}return A}},jw=new Y,ls=new PP,iF=new Y,Rw=new Y,uw=new Y,Yt=class extends cB{constructor(){super(),this.type="AudioListener",this.context=ig.getContext(),this.gain=this.context.createGain(),this.gain.connect(this.context.destination),this.filter=null,this.timeDelta=0,this._clock=new ie}getInput(){return this.gain}removeFilter(){return this.filter!==null&&(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination),this.gain.connect(this.context.destination),this.filter=null),this}getFilter(){return this.filter}setFilter(A){return this.filter!==null?(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination)):this.gain.disconnect(this.context.destination),this.filter=A,this.gain.connect(this.filter),this.filter.connect(this.context.destination),this}getMasterVolume(){return this.gain.gain.value}setMasterVolume(A){return this.gain.gain.setTargetAtTime(A,this.context.currentTime,.01),this}updateMatrixWorld(A){super.updateMatrixWorld(A);let B=this.context.listener;if(this.timeDelta=this._clock.getDelta(),this.matrixWorld.decompose(jw,ls,iF),Rw.set(0,0,-1).applyQuaternion(ls),uw.set(0,1,0).applyQuaternion(ls),B.positionX){let P=this.context.currentTime+this.timeDelta;B.positionX.linearRampToValueAtTime(jw.x,P),B.positionY.linearRampToValueAtTime(jw.y,P),B.positionZ.linearRampToValueAtTime(jw.z,P),B.forwardX.linearRampToValueAtTime(Rw.x,P),B.forwardY.linearRampToValueAtTime(Rw.y,P),B.forwardZ.linearRampToValueAtTime(Rw.z,P),B.upX.linearRampToValueAtTime(uw.x,P),B.upY.linearRampToValueAtTime(uw.y,P),B.upZ.linearRampToValueAtTime(uw.z,P)}else B.setPosition(jw.x,jw.y,jw.z),B.setOrientation(Rw.x,Rw.y,Rw.z,uw.x,uw.y,uw.z)}},ce=class extends cB{constructor(A){super(),this.type="Audio",this.listener=A,this.context=A.context,this.gain=this.context.createGain(),this.gain.connect(A.getInput()),this.autoplay=!1,this.buffer=null,this.detune=0,this.loop=!1,this.loopStart=0,this.loopEnd=0,this.offset=0,this.duration=void 0,this.playbackRate=1,this.isPlaying=!1,this.hasPlaybackControl=!0,this.source=null,this.sourceType="empty",this._startedAt=0,this._progress=0,this._connected=!1,this.filters=[]}getOutput(){return this.gain}setNodeSource(A){return this.hasPlaybackControl=!1,this.sourceType="audioNode",this.source=A,this.connect(),this}setMediaElementSource(A){return this.hasPlaybackControl=!1,this.sourceType="mediaNode",this.source=this.context.createMediaElementSource(A),this.connect(),this}setMediaStreamSource(A){return this.hasPlaybackControl=!1,this.sourceType="mediaStreamNode",this.source=this.context.createMediaStreamSource(A),this.connect(),this}setBuffer(A){return this.buffer=A,this.sourceType="buffer",this.autoplay&&this.play(),this}play(A=0){if(this.isPlaying===!0){console.warn("THREE.Audio: Audio is already playing.");return}if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}this._startedAt=this.context.currentTime+A;let B=this.context.createBufferSource();return B.buffer=this.buffer,B.loop=this.loop,B.loopStart=this.loopStart,B.loopEnd=this.loopEnd,B.onended=this.onEnded.bind(this),B.start(this._startedAt,this._progress+this.offset,this.duration),this.isPlaying=!0,this.source=B,this.setDetune(this.detune),this.setPlaybackRate(this.playbackRate),this.connect()}pause(){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.isPlaying===!0&&(this._progress+=Math.max(this.context.currentTime-this._startedAt,0)*this.playbackRate,this.loop===!0&&(this._progress=this._progress%(this.duration||this.buffer.duration)),this.source.stop(),this.source.onended=null,this.isPlaying=!1),this}stop(A=0){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this._progress=0,this.source!==null&&(this.source.stop(this.context.currentTime+A),this.source.onended=null),this.isPlaying=!1,this}connect(){if(this.filters.length>0){this.source.connect(this.filters[0]);for(let A=1,B=this.filters.length;A<B;A++)this.filters[A-1].connect(this.filters[A]);this.filters[this.filters.length-1].connect(this.getOutput())}else this.source.connect(this.getOutput());return this._connected=!0,this}disconnect(){if(this._connected!==!1){if(this.filters.length>0){this.source.disconnect(this.filters[0]);for(let A=1,B=this.filters.length;A<B;A++)this.filters[A-1].disconnect(this.filters[A]);this.filters[this.filters.length-1].disconnect(this.getOutput())}else this.source.disconnect(this.getOutput());return this._connected=!1,this}}getFilters(){return this.filters}setFilters(A){return A||(A=[]),this._connected===!0?(this.disconnect(),this.filters=A.slice(),this.connect()):this.filters=A.slice(),this}setDetune(A){return this.detune=A,this.isPlaying===!0&&this.source.detune!==void 0&&this.source.detune.setTargetAtTime(this.detune,this.context.currentTime,.01),this}getDetune(){return this.detune}getFilter(){return this.getFilters()[0]}setFilter(A){return this.setFilters(A?[A]:[])}setPlaybackRate(A){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.playbackRate=A,this.isPlaying===!0&&this.source.playbackRate.setTargetAtTime(this.playbackRate,this.context.currentTime,.01),this}getPlaybackRate(){return this.playbackRate}onEnded(){this.isPlaying=!1,this._progress=0}getLoop(){return this.hasPlaybackControl===!1?(console.warn("THREE.Audio: this Audio has no playback control."),!1):this.loop}setLoop(A){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.loop=A,this.isPlaying===!0&&(this.source.loop=this.loop),this}setLoopStart(A){return this.loopStart=A,this}setLoopEnd(A){return this.loopEnd=A,this}getVolume(){return this.gain.gain.value}setVolume(A){return this.gain.gain.setTargetAtTime(A,this.context.currentTime,.01),this}copy(A,B){return super.copy(A,B),A.sourceType!=="buffer"?(console.warn("THREE.Audio: Audio source type cannot be copied."),this):(this.autoplay=A.autoplay,this.buffer=A.buffer,this.detune=A.detune,this.loop=A.loop,this.loopStart=A.loopStart,this.loopEnd=A.loopEnd,this.offset=A.offset,this.duration=A.duration,this.playbackRate=A.playbackRate,this.hasPlaybackControl=A.hasPlaybackControl,this.sourceType=A.sourceType,this.filters=A.filters.slice(),this)}clone(A){return new this.constructor(this.listener).copy(this,A)}},xw=new Y,r8=new PP,cF=new Y,zw=new Y,Gt=class extends ce{constructor(A){super(A),this.panner=this.context.createPanner(),this.panner.panningModel="HRTF",this.panner.connect(this.gain)}connect(){return super.connect(),this.panner.connect(this.gain),this}disconnect(){return super.disconnect(),this.panner.disconnect(this.gain),this}getOutput(){return this.panner}getRefDistance(){return this.panner.refDistance}setRefDistance(A){return this.panner.refDistance=A,this}getRolloffFactor(){return this.panner.rolloffFactor}setRolloffFactor(A){return this.panner.rolloffFactor=A,this}getDistanceModel(){return this.panner.distanceModel}setDistanceModel(A){return this.panner.distanceModel=A,this}getMaxDistance(){return this.panner.maxDistance}setMaxDistance(A){return this.panner.maxDistance=A,this}setDirectionalCone(A,B,P){return this.panner.coneInnerAngle=A,this.panner.coneOuterAngle=B,this.panner.coneOuterGain=P,this}updateMatrixWorld(A){if(super.updateMatrixWorld(A),this.hasPlaybackControl===!0&&this.isPlaying===!1)return;this.matrixWorld.decompose(xw,r8,cF),zw.set(0,0,1).applyQuaternion(r8);let B=this.panner;if(B.positionX){let P=this.context.currentTime+this.listener.timeDelta;B.positionX.linearRampToValueAtTime(xw.x,P),B.positionY.linearRampToValueAtTime(xw.y,P),B.positionZ.linearRampToValueAtTime(xw.z,P),B.orientationX.linearRampToValueAtTime(zw.x,P),B.orientationY.linearRampToValueAtTime(zw.y,P),B.orientationZ.linearRampToValueAtTime(zw.z,P)}else B.setPosition(xw.x,xw.y,xw.z),B.setOrientation(zw.x,zw.y,zw.z)}},Nt=class{constructor(A,B=2048){this.analyser=A.context.createAnalyser(),this.analyser.fftSize=B,this.data=new Uint8Array(this.analyser.frequencyBinCount),A.getOutput().connect(this.analyser)}getFrequencyData(){return this.analyser.getByteFrequencyData(this.data),this.data}getAverageFrequency(){let A=0,B=this.getFrequencyData();for(let P=0;P<B.length;P++)A+=B[P];return A/B.length}},he=class{constructor(A,B,P){this.binding=A,this.valueSize=P;let Q,D,g;switch(B){case"quaternion":Q=this._slerp,D=this._slerpAdditive,g=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(P*6),this._workIndex=5;break;case"string":case"bool":Q=this._select,D=this._select,g=this._setAdditiveIdentityOther,this.buffer=new Array(P*5);break;default:Q=this._lerp,D=this._lerpAdditive,g=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(P*5)}this._mixBufferRegion=Q,this._mixBufferRegionAdditive=D,this._setIdentity=g,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(A,B){let P=this.buffer,Q=this.valueSize,D=A*Q+Q,g=this.cumulativeWeight;if(g===0){for(let E=0;E!==Q;++E)P[D+E]=P[E];g=B}else{g+=B;let E=B/g;this._mixBufferRegion(P,D,0,E,Q)}this.cumulativeWeight=g}accumulateAdditive(A){let B=this.buffer,P=this.valueSize,Q=P*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(B,Q,0,A,P),this.cumulativeWeightAdditive+=A}apply(A){let B=this.valueSize,P=this.buffer,Q=A*B+B,D=this.cumulativeWeight,g=this.cumulativeWeightAdditive,E=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,D<1){let e=B*this._origIndex;this._mixBufferRegion(P,Q,e,1-D,B)}g>0&&this._mixBufferRegionAdditive(P,Q,this._addIndex*B,1,B);for(let e=B,C=B+B;e!==C;++e)if(P[e]!==P[e+B]){E.setValue(P,Q);break}}saveOriginalState(){let A=this.binding,B=this.buffer,P=this.valueSize,Q=P*this._origIndex;A.getValue(B,Q);for(let D=P,g=Q;D!==g;++D)B[D]=B[Q+D%P];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let A=this.valueSize*3;this.binding.setValue(this.buffer,A)}_setAdditiveIdentityNumeric(){let A=this._addIndex*this.valueSize,B=A+this.valueSize;for(let P=A;P<B;P++)this.buffer[P]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let A=this._origIndex*this.valueSize,B=this._addIndex*this.valueSize;for(let P=0;P<this.valueSize;P++)this.buffer[B+P]=this.buffer[A+P]}_select(A,B,P,Q,D){if(Q>=.5)for(let g=0;g!==D;++g)A[B+g]=A[P+g]}_slerp(A,B,P,Q){PP.slerpFlat(A,B,A,B,A,P,Q)}_slerpAdditive(A,B,P,Q,D){let g=this._workIndex*D;PP.multiplyQuaternionsFlat(A,g,A,B,A,P),PP.slerpFlat(A,B,A,B,A,g,Q)}_lerp(A,B,P,Q,D){let g=1-Q;for(let E=0;E!==D;++E){let e=B+E;A[e]=A[e]*g+A[P+E]*Q}}_lerpAdditive(A,B,P,Q,D){for(let g=0;g!==D;++g){let E=B+g;A[E]=A[E]+A[P+g]*Q}}},yn="\\[\\]\\.:\\/",hF=new RegExp("["+yn+"]","g"),Wn="[^"+yn+"]",IF="[^"+yn.replace("\\.","")+"]",rF=/((?:WC+[\/:])*)/.source.replace("WC",Wn),FF=/(WCOD+)?/.source.replace("WCOD",IF),MF=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Wn),aF=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Wn),fF=new RegExp("^"+rF+FF+MF+aF+"$"),HF=["material","materials","bones","map"],Os=class{constructor(A,B,P){let Q=P||IB.parseTrackName(B);this._targetGroup=A,this._bindings=A.subscribe_(B,Q)}getValue(A,B){this.bind();let P=this._targetGroup.nCachedObjects_,Q=this._bindings[P];Q!==void 0&&Q.getValue(A,B)}setValue(A,B){let P=this._bindings;for(let Q=this._targetGroup.nCachedObjects_,D=P.length;Q!==D;++Q)P[Q].setValue(A,B)}bind(){let A=this._bindings;for(let B=this._targetGroup.nCachedObjects_,P=A.length;B!==P;++B)A[B].bind()}unbind(){let A=this._bindings;for(let B=this._targetGroup.nCachedObjects_,P=A.length;B!==P;++B)A[B].unbind()}},IB=class w{constructor(A,B,P){this.path=B,this.parsedPath=P||w.parseTrackName(B),this.node=w.findNode(A,this.parsedPath.nodeName),this.rootNode=A,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(A,B,P){return A&&A.isAnimationObjectGroup?new w.Composite(A,B,P):new w(A,B,P)}static sanitizeNodeName(A){return A.replace(/\s/g,"_").replace(hF,"")}static parseTrackName(A){let B=fF.exec(A);if(B===null)throw new Error("PropertyBinding: Cannot parse trackName: "+A);let P={nodeName:B[2],objectName:B[3],objectIndex:B[4],propertyName:B[5],propertyIndex:B[6]},Q=P.nodeName&&P.nodeName.lastIndexOf(".");if(Q!==void 0&&Q!==-1){let D=P.nodeName.substring(Q+1);HF.indexOf(D)!==-1&&(P.nodeName=P.nodeName.substring(0,Q),P.objectName=D)}if(P.propertyName===null||P.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+A);return P}static findNode(A,B){if(B===void 0||B===""||B==="."||B===-1||B===A.name||B===A.uuid)return A;if(A.skeleton){let P=A.skeleton.getBoneByName(B);if(P!==void 0)return P}if(A.children){let P=function(D){for(let g=0;g<D.length;g++){let E=D[g];if(E.name===B||E.uuid===B)return E;let e=P(E.children);if(e)return e}return null},Q=P(A.children);if(Q)return Q}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(A,B){A[B]=this.targetObject[this.propertyName]}_getValue_array(A,B){let P=this.resolvedProperty;for(let Q=0,D=P.length;Q!==D;++Q)A[B++]=P[Q]}_getValue_arrayElement(A,B){A[B]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(A,B){this.resolvedProperty.toArray(A,B)}_setValue_direct(A,B){this.targetObject[this.propertyName]=A[B]}_setValue_direct_setNeedsUpdate(A,B){this.targetObject[this.propertyName]=A[B],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(A,B){this.targetObject[this.propertyName]=A[B],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(A,B){let P=this.resolvedProperty;for(let Q=0,D=P.length;Q!==D;++Q)P[Q]=A[B++]}_setValue_array_setNeedsUpdate(A,B){let P=this.resolvedProperty;for(let Q=0,D=P.length;Q!==D;++Q)P[Q]=A[B++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(A,B){let P=this.resolvedProperty;for(let Q=0,D=P.length;Q!==D;++Q)P[Q]=A[B++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(A,B){this.resolvedProperty[this.propertyIndex]=A[B]}_setValue_arrayElement_setNeedsUpdate(A,B){this.resolvedProperty[this.propertyIndex]=A[B],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(A,B){this.resolvedProperty[this.propertyIndex]=A[B],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(A,B){this.resolvedProperty.fromArray(A,B)}_setValue_fromArray_setNeedsUpdate(A,B){this.resolvedProperty.fromArray(A,B),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(A,B){this.resolvedProperty.fromArray(A,B),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(A,B){this.bind(),this.getValue(A,B)}_setValue_unbound(A,B){this.bind(),this.setValue(A,B)}bind(){let A=this.node,B=this.parsedPath,P=B.objectName,Q=B.propertyName,D=B.propertyIndex;if(A||(A=w.findNode(this.rootNode,B.nodeName),this.node=A),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!A){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(P){let C=B.objectIndex;switch(P){case"materials":if(!A.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!A.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}A=A.material.materials;break;case"bones":if(!A.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}A=A.skeleton.bones;for(let t=0;t<A.length;t++)if(A[t].name===C){C=t;break}break;case"map":if("map"in A){A=A.map;break}if(!A.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!A.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}A=A.material.map;break;default:if(A[P]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}A=A[P]}if(C!==void 0){if(A[C]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,A);return}A=A[C]}}let g=A[Q];if(g===void 0){let C=B.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+C+"."+Q+" but it wasn't found.",A);return}let E=this.Versioning.None;this.targetObject=A,A.isMaterial===!0?E=this.Versioning.NeedsUpdate:A.isObject3D===!0&&(E=this.Versioning.MatrixWorldNeedsUpdate);let e=this.BindingType.Direct;if(D!==void 0){if(Q==="morphTargetInfluences"){if(!A.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!A.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}A.morphTargetDictionary[D]!==void 0&&(D=A.morphTargetDictionary[D])}e=this.BindingType.ArrayElement,this.resolvedProperty=g,this.propertyIndex=D}else g.fromArray!==void 0&&g.toArray!==void 0?(e=this.BindingType.HasFromToArray,this.resolvedProperty=g):Array.isArray(g)?(e=this.BindingType.EntireArray,this.resolvedProperty=g):this.propertyName=Q;this.getValue=this.GetterByBindingType[e],this.setValue=this.SetterByBindingTypeAndVersioning[e][E]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};IB.Composite=Os;IB.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};IB.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};IB.prototype.GetterByBindingType=[IB.prototype._getValue_direct,IB.prototype._getValue_array,IB.prototype._getValue_arrayElement,IB.prototype._getValue_toArray];IB.prototype.SetterByBindingTypeAndVersioning=[[IB.prototype._setValue_direct,IB.prototype._setValue_direct_setNeedsUpdate,IB.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[IB.prototype._setValue_array,IB.prototype._setValue_array_setNeedsUpdate,IB.prototype._setValue_array_setMatrixWorldNeedsUpdate],[IB.prototype._setValue_arrayElement,IB.prototype._setValue_arrayElement_setNeedsUpdate,IB.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[IB.prototype._setValue_fromArray,IB.prototype._setValue_fromArray_setNeedsUpdate,IB.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var St=class{constructor(){this.isAnimationObjectGroup=!0,this.uuid=zP(),this._objects=Array.prototype.slice.call(arguments),this.nCachedObjects_=0;let A={};this._indicesByUUID=A;for(let P=0,Q=arguments.length;P!==Q;++P)A[arguments[P].uuid]=P;this._paths=[],this._parsedPaths=[],this._bindings=[],this._bindingsIndicesByPath={};let B=this;this.stats={objects:{get total(){return B._objects.length},get inUse(){return this.total-B.nCachedObjects_}},get bindingsPerObject(){return B._bindings.length}}}add(){let A=this._objects,B=this._indicesByUUID,P=this._paths,Q=this._parsedPaths,D=this._bindings,g=D.length,E,e=A.length,C=this.nCachedObjects_;for(let t=0,o=arguments.length;t!==o;++t){let s=arguments[t],n=s.uuid,i=B[n];if(i===void 0){i=e++,B[n]=i,A.push(s);for(let I=0,h=g;I!==h;++I)D[I].push(new IB(s,P[I],Q[I]))}else if(i<C){E=A[i];let I=--C,h=A[I];B[h.uuid]=i,A[i]=h,B[n]=I,A[I]=s;for(let c=0,r=g;c!==r;++c){let F=D[c],M=F[I],j=F[i];F[i]=M,j===void 0&&(j=new IB(s,P[c],Q[c])),F[I]=j}}else A[i]!==E&&console.error("THREE.AnimationObjectGroup: Different objects with the same UUID detected. Clean the caches or recreate your infrastructure when reloading scenes.")}this.nCachedObjects_=C}remove(){let A=this._objects,B=this._indicesByUUID,P=this._bindings,Q=P.length,D=this.nCachedObjects_;for(let g=0,E=arguments.length;g!==E;++g){let e=arguments[g],C=e.uuid,t=B[C];if(t!==void 0&&t>=D){let o=D++,s=A[o];B[s.uuid]=t,A[t]=s,B[C]=o,A[o]=e;for(let n=0,i=Q;n!==i;++n){let I=P[n],h=I[o],c=I[t];I[t]=h,I[o]=c}}}this.nCachedObjects_=D}uncache(){let A=this._objects,B=this._indicesByUUID,P=this._bindings,Q=P.length,D=this.nCachedObjects_,g=A.length;for(let E=0,e=arguments.length;E!==e;++E){let C=arguments[E],t=C.uuid,o=B[t];if(o!==void 0)if(delete B[t],o<D){let s=--D,n=A[s],i=--g,I=A[i];B[n.uuid]=o,A[o]=n,B[I.uuid]=s,A[s]=I,A.pop();for(let h=0,c=Q;h!==c;++h){let r=P[h],F=r[s],M=r[i];r[o]=F,r[s]=M,r.pop()}}else{let s=--g,n=A[s];s>0&&(B[n.uuid]=o),A[o]=n,A.pop();for(let i=0,I=Q;i!==I;++i){let h=P[i];h[o]=h[s],h.pop()}}}this.nCachedObjects_=D}subscribe_(A,B){let P=this._bindingsIndicesByPath,Q=P[A],D=this._bindings;if(Q!==void 0)return D[Q];let g=this._paths,E=this._parsedPaths,e=this._objects,C=e.length,t=this.nCachedObjects_,o=new Array(C);Q=D.length,P[A]=Q,g.push(A),E.push(B),D.push(o);for(let s=t,n=e.length;s!==n;++s){let i=e[s];o[s]=new IB(i,A,B)}return o}unsubscribe_(A){let B=this._bindingsIndicesByPath,P=B[A];if(P!==void 0){let Q=this._paths,D=this._parsedPaths,g=this._bindings,E=g.length-1,e=g[E],C=A[E];B[C]=P,g[P]=e,g.pop(),D[P]=D[E],D.pop(),Q[P]=Q[E],Q.pop()}}},Ie=class{constructor(A,B,P=null,Q=B.blendMode){this._mixer=A,this._clip=B,this._localRoot=P,this.blendMode=Q;let D=B.tracks,g=D.length,E=new Array(g),e={endingStart:$Q,endingEnd:$Q};for(let C=0;C!==g;++C){let t=D[C].createInterpolant(null);E[C]=t,t.settings=e}this._interpolantSettings=e,this._interpolants=E,this._propertyBindings=new Array(g),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=fn,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(A){return this._startTime=A,this}setLoop(A,B){return this.loop=A,this.repetitions=B,this}setEffectiveWeight(A){return this.weight=A,this._effectiveWeight=this.enabled?A:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(A){return this._scheduleFading(A,0,1)}fadeOut(A){return this._scheduleFading(A,1,0)}crossFadeFrom(A,B,P=!1){if(A.fadeOut(B),this.fadeIn(B),P===!0){let Q=this._clip.duration,D=A._clip.duration,g=D/Q,E=Q/D;A.warp(1,g,B),this.warp(E,1,B)}return this}crossFadeTo(A,B,P=!1){return A.crossFadeFrom(this,B,P)}stopFading(){let A=this._weightInterpolant;return A!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(A)),this}setEffectiveTimeScale(A){return this.timeScale=A,this._effectiveTimeScale=this.paused?0:A,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(A){return this.timeScale=this._clip.duration/A,this.stopWarping()}syncWith(A){return this.time=A.time,this.timeScale=A.timeScale,this.stopWarping()}halt(A){return this.warp(this._effectiveTimeScale,0,A)}warp(A,B,P){let Q=this._mixer,D=Q.time,g=this.timeScale,E=this._timeScaleInterpolant;E===null&&(E=Q._lendControlInterpolant(),this._timeScaleInterpolant=E);let e=E.parameterPositions,C=E.sampleValues;return e[0]=D,e[1]=D+P,C[0]=A/g,C[1]=B/g,this}stopWarping(){let A=this._timeScaleInterpolant;return A!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(A)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(A,B,P,Q){if(!this.enabled){this._updateWeight(A);return}let D=this._startTime;if(D!==null){let e=(A-D)*P;e<0||P===0?B=0:(this._startTime=null,B=P*e)}B*=this._updateTimeScale(A);let g=this._updateTime(B),E=this._updateWeight(A);if(E>0){let e=this._interpolants,C=this._propertyBindings;switch(this.blendMode){case Ro:for(let t=0,o=e.length;t!==o;++t)e[t].evaluate(g),C[t].accumulateAdditive(E);break;case gC:default:for(let t=0,o=e.length;t!==o;++t)e[t].evaluate(g),C[t].accumulate(Q,E)}}}_updateWeight(A){let B=0;if(this.enabled){B=this.weight;let P=this._weightInterpolant;if(P!==null){let Q=P.evaluate(A)[0];B*=Q,A>P.parameterPositions[1]&&(this.stopFading(),Q===0&&(this.enabled=!1))}}return this._effectiveWeight=B,B}_updateTimeScale(A){let B=0;if(!this.paused){B=this.timeScale;let P=this._timeScaleInterpolant;if(P!==null){let Q=P.evaluate(A)[0];B*=Q,A>P.parameterPositions[1]&&(this.stopWarping(),B===0?this.paused=!0:this.timeScale=B)}}return this._effectiveTimeScale=B,B}_updateTime(A){let B=this._clip.duration,P=this.loop,Q=this.time+A,D=this._loopCount,g=P===Hn;if(A===0)return D===-1?Q:g&&(D&1)===1?B-Q:Q;if(P===an){D===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));A:{if(Q>=B)Q=B;else if(Q<0)Q=0;else{this.time=Q;break A}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=Q,this._mixer.dispatchEvent({type:"finished",action:this,direction:A<0?-1:1})}}else{if(D===-1&&(A>=0?(D=0,this._setEndings(!0,this.repetitions===0,g)):this._setEndings(this.repetitions===0,!0,g)),Q>=B||Q<0){let E=Math.floor(Q/B);Q-=B*E,D+=Math.abs(E);let e=this.repetitions-D;if(e<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,Q=A>0?B:0,this.time=Q,this._mixer.dispatchEvent({type:"finished",action:this,direction:A>0?1:-1});else{if(e===1){let C=A<0;this._setEndings(C,!C,g)}else this._setEndings(!1,!1,g);this._loopCount=D,this.time=Q,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:E})}}else this.time=Q;if(g&&(D&1)===1)return B-Q}return Q}_setEndings(A,B,P){let Q=this._interpolantSettings;P?(Q.endingStart=Aw,Q.endingEnd=Aw):(A?Q.endingStart=this.zeroSlopeAtStart?Aw:$Q:Q.endingStart=ND,B?Q.endingEnd=this.zeroSlopeAtEnd?Aw:$Q:Q.endingEnd=ND)}_scheduleFading(A,B,P){let Q=this._mixer,D=Q.time,g=this._weightInterpolant;g===null&&(g=Q._lendControlInterpolant(),this._weightInterpolant=g);let E=g.parameterPositions,e=g.sampleValues;return E[0]=D,e[0]=B,E[1]=D+A,e[1]=P,this}},TF=new Float32Array(1),Ot=class extends dP{constructor(A){super(),this._root=A,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(A,B){let P=A._localRoot||this._root,Q=A._clip.tracks,D=Q.length,g=A._propertyBindings,E=A._interpolants,e=P.uuid,C=this._bindingsByRootAndName,t=C[e];t===void 0&&(t={},C[e]=t);for(let o=0;o!==D;++o){let s=Q[o],n=s.name,i=t[n];if(i!==void 0)++i.referenceCount,g[o]=i;else{if(i=g[o],i!==void 0){i._cacheIndex===null&&(++i.referenceCount,this._addInactiveBinding(i,e,n));continue}let I=B&&B._propertyBindings[o].binding.parsedPath;i=new he(IB.create(P,n,I),s.ValueTypeName,s.getValueSize()),++i.referenceCount,this._addInactiveBinding(i,e,n),g[o]=i}E[o].resultBuffer=i.buffer}}_activateAction(A){if(!this._isActiveAction(A)){if(A._cacheIndex===null){let P=(A._localRoot||this._root).uuid,Q=A._clip.uuid,D=this._actionsByClip[Q];this._bindAction(A,D&&D.knownActions[0]),this._addInactiveAction(A,Q,P)}let B=A._propertyBindings;for(let P=0,Q=B.length;P!==Q;++P){let D=B[P];D.useCount++===0&&(this._lendBinding(D),D.saveOriginalState())}this._lendAction(A)}}_deactivateAction(A){if(this._isActiveAction(A)){let B=A._propertyBindings;for(let P=0,Q=B.length;P!==Q;++P){let D=B[P];--D.useCount===0&&(D.restoreOriginalState(),this._takeBackBinding(D))}this._takeBackAction(A)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let A=this;this.stats={actions:{get total(){return A._actions.length},get inUse(){return A._nActiveActions}},bindings:{get total(){return A._bindings.length},get inUse(){return A._nActiveBindings}},controlInterpolants:{get total(){return A._controlInterpolants.length},get inUse(){return A._nActiveControlInterpolants}}}}_isActiveAction(A){let B=A._cacheIndex;return B!==null&&B<this._nActiveActions}_addInactiveAction(A,B,P){let Q=this._actions,D=this._actionsByClip,g=D[B];if(g===void 0)g={knownActions:[A],actionByRoot:{}},A._byClipCacheIndex=0,D[B]=g;else{let E=g.knownActions;A._byClipCacheIndex=E.length,E.push(A)}A._cacheIndex=Q.length,Q.push(A),g.actionByRoot[P]=A}_removeInactiveAction(A){let B=this._actions,P=B[B.length-1],Q=A._cacheIndex;P._cacheIndex=Q,B[Q]=P,B.pop(),A._cacheIndex=null;let D=A._clip.uuid,g=this._actionsByClip,E=g[D],e=E.knownActions,C=e[e.length-1],t=A._byClipCacheIndex;C._byClipCacheIndex=t,e[t]=C,e.pop(),A._byClipCacheIndex=null;let o=E.actionByRoot,s=(A._localRoot||this._root).uuid;delete o[s],e.length===0&&delete g[D],this._removeInactiveBindingsForAction(A)}_removeInactiveBindingsForAction(A){let B=A._propertyBindings;for(let P=0,Q=B.length;P!==Q;++P){let D=B[P];--D.referenceCount===0&&this._removeInactiveBinding(D)}}_lendAction(A){let B=this._actions,P=A._cacheIndex,Q=this._nActiveActions++,D=B[Q];A._cacheIndex=Q,B[Q]=A,D._cacheIndex=P,B[P]=D}_takeBackAction(A){let B=this._actions,P=A._cacheIndex,Q=--this._nActiveActions,D=B[Q];A._cacheIndex=Q,B[Q]=A,D._cacheIndex=P,B[P]=D}_addInactiveBinding(A,B,P){let Q=this._bindingsByRootAndName,D=this._bindings,g=Q[B];g===void 0&&(g={},Q[B]=g),g[P]=A,A._cacheIndex=D.length,D.push(A)}_removeInactiveBinding(A){let B=this._bindings,P=A.binding,Q=P.rootNode.uuid,D=P.path,g=this._bindingsByRootAndName,E=g[Q],e=B[B.length-1],C=A._cacheIndex;e._cacheIndex=C,B[C]=e,B.pop(),delete E[D],Object.keys(E).length===0&&delete g[Q]}_lendBinding(A){let B=this._bindings,P=A._cacheIndex,Q=this._nActiveBindings++,D=B[Q];A._cacheIndex=Q,B[Q]=A,D._cacheIndex=P,B[P]=D}_takeBackBinding(A){let B=this._bindings,P=A._cacheIndex,Q=--this._nActiveBindings,D=B[Q];A._cacheIndex=Q,B[Q]=A,D._cacheIndex=P,B[P]=D}_lendControlInterpolant(){let A=this._controlInterpolants,B=this._nActiveControlInterpolants++,P=A[B];return P===void 0&&(P=new tg(new Float32Array(2),new Float32Array(2),1,TF),P.__cacheIndex=B,A[B]=P),P}_takeBackControlInterpolant(A){let B=this._controlInterpolants,P=A.__cacheIndex,Q=--this._nActiveControlInterpolants,D=B[Q];A.__cacheIndex=Q,B[Q]=A,D.__cacheIndex=P,B[P]=D}clipAction(A,B,P){let Q=B||this._root,D=Q.uuid,g=typeof A=="string"?sw.findByName(Q,A):A,E=g!==null?g.uuid:A,e=this._actionsByClip[E],C=null;if(P===void 0&&(g!==null?P=g.blendMode:P=gC),e!==void 0){let o=e.actionByRoot[D];if(o!==void 0&&o.blendMode===P)return o;C=e.knownActions[0],g===null&&(g=C._clip)}if(g===null)return null;let t=new Ie(this,g,B,P);return this._bindAction(t,C),this._addInactiveAction(t,E,D),t}existingAction(A,B){let P=B||this._root,Q=P.uuid,D=typeof A=="string"?sw.findByName(P,A):A,g=D?D.uuid:A,E=this._actionsByClip[g];return E!==void 0&&E.actionByRoot[Q]||null}stopAllAction(){let A=this._actions,B=this._nActiveActions;for(let P=B-1;P>=0;--P)A[P].stop();return this}update(A){A*=this.timeScale;let B=this._actions,P=this._nActiveActions,Q=this.time+=A,D=Math.sign(A),g=this._accuIndex^=1;for(let C=0;C!==P;++C)B[C]._update(Q,A,D,g);let E=this._bindings,e=this._nActiveBindings;for(let C=0;C!==e;++C)E[C].apply(g);return this}setTime(A){this.time=0;for(let B=0;B<this._actions.length;B++)this._actions[B].time=0;return this.update(A)}getRoot(){return this._root}uncacheClip(A){let B=this._actions,P=A.uuid,Q=this._actionsByClip,D=Q[P];if(D!==void 0){let g=D.knownActions;for(let E=0,e=g.length;E!==e;++E){let C=g[E];this._deactivateAction(C);let t=C._cacheIndex,o=B[B.length-1];C._cacheIndex=null,C._byClipCacheIndex=null,o._cacheIndex=t,B[t]=o,B.pop(),this._removeInactiveBindingsForAction(C)}delete Q[P]}}uncacheRoot(A){let B=A.uuid,P=this._actionsByClip;for(let g in P){let E=P[g].actionByRoot,e=E[B];e!==void 0&&(this._deactivateAction(e),this._removeInactiveAction(e))}let Q=this._bindingsByRootAndName,D=Q[B];if(D!==void 0)for(let g in D){let E=D[g];E.restoreOriginalState(),this._removeInactiveBinding(E)}}uncacheAction(A,B){let P=this.existingAction(A,B);P!==null&&(this._deactivateAction(P),this._removeInactiveAction(P))}},Lt=class extends WD{constructor(A=1,B=1,P=1,Q={}){super(A,B,Q),this.isRenderTarget3D=!0,this.depth=P,this.texture=new Nw(null,A,B,P),this._setTextureOptions(Q),this.texture.isRenderTargetTexture=!0}},yt=class w{constructor(A){this.value=A}clone(){return new w(this.value.clone===void 0?this.value:this.value.clone())}},UF=0,Wt=class extends dP{constructor(){super(),this.isUniformsGroup=!0,Object.defineProperty(this,"id",{value:UF++}),this.name="",this.usage=OD,this.uniforms=[]}add(A){return this.uniforms.push(A),this}remove(A){let B=this.uniforms.indexOf(A);return B!==-1&&this.uniforms.splice(B,1),this}setName(A){return this.name=A,this}setUsage(A){return this.usage=A,this}dispose(){this.dispatchEvent({type:"dispose"})}copy(A){this.name=A.name,this.usage=A.usage;let B=A.uniforms;this.uniforms.length=0;for(let P=0,Q=B.length;P<Q;P++){let D=Array.isArray(B[P])?B[P]:[B[P]];for(let g=0;g<D.length;g++)this.uniforms.push(D[g].clone())}return this}clone(){return new this.constructor().copy(this)}},mt=class extends yw{constructor(A,B,P=1){super(A,B),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=P}copy(A){return super.copy(A),this.meshPerAttribute=A.meshPerAttribute,this}clone(A){let B=super.clone(A);return B.meshPerAttribute=this.meshPerAttribute,B}toJSON(A){let B=super.toJSON(A);return B.isInstancedInterleavedBuffer=!0,B.meshPerAttribute=this.meshPerAttribute,B}},bt=class{constructor(A,B,P,Q,D,g=!1){this.isGLBufferAttribute=!0,this.name="",this.buffer=A,this.type=B,this.itemSize=P,this.elementSize=Q,this.count=D,this.normalized=g,this.version=0}set needsUpdate(A){A===!0&&this.version++}setBuffer(A){return this.buffer=A,this}setType(A,B){return this.type=A,this.elementSize=B,this}setItemSize(A){return this.itemSize=A,this}setCount(A){return this.count=A,this}},F8=new ZA,Kt=class{constructor(A,B,P=0,Q=1/0){this.ray=new pQ(A,B),this.near=P,this.far=Q,this.camera=null,this.layers=new Sw,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(A,B){this.ray.set(A,B)}setFromCamera(A,B){B.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(B.matrixWorld),this.ray.direction.set(A.x,A.y,.5).unproject(B).sub(this.ray.origin).normalize(),this.camera=B):B.isOrthographicCamera?(this.ray.origin.set(A.x,A.y,(B.near+B.far)/(B.near-B.far)).unproject(B),this.ray.direction.set(0,0,-1).transformDirection(B.matrixWorld),this.camera=B):console.error("THREE.Raycaster: Unsupported camera type: "+B.type)}setFromXRController(A){return F8.identity().extractRotation(A.matrixWorld),this.ray.origin.setFromMatrixPosition(A.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(F8),this}intersectObject(A,B=!0,P=[]){return Ls(A,this,P,B),P.sort(M8),P}intersectObjects(A,B=!0,P=[]){for(let Q=0,D=A.length;Q<D;Q++)Ls(A[Q],this,P,B);return P.sort(M8),P}};function M8(w,A){return w.distance-A.distance}function Ls(w,A,B,P){let Q=!0;if(w.layers.test(A.layers)&&w.raycast(A,B)===!1&&(Q=!1),Q===!0&&P===!0){let D=w.children;for(let g=0,E=D.length;g<E;g++)Ls(D[g],A,B,!0)}}var Jt=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(A){this._document=A,A.hidden!==void 0&&(this._pageVisibilityHandler=lF.bind(this),A.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(A){return this._timescale=A,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(A){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(A!==void 0?A:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function lF(){this._document.hidden===!1&&this.reset()}var Xt=class{constructor(A=1,B=0,P=0){this.radius=A,this.phi=B,this.theta=P}set(A,B,P){return this.radius=A,this.phi=B,this.theta=P,this}copy(A){return this.radius=A.radius,this.phi=A.phi,this.theta=A.theta,this}makeSafe(){return this.phi=_A(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(A){return this.setFromCartesianCoords(A.x,A.y,A.z)}setFromCartesianCoords(A,B,P){return this.radius=Math.sqrt(A*A+B*B+P*P),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(A,P),this.phi=Math.acos(_A(B/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},Vt=class{constructor(A=1,B=0,P=0){this.radius=A,this.theta=B,this.y=P}set(A,B,P){return this.radius=A,this.theta=B,this.y=P,this}copy(A){return this.radius=A.radius,this.theta=A.theta,this.y=A.y,this}setFromVector3(A){return this.setFromCartesianCoords(A.x,A.y,A.z)}setFromCartesianCoords(A,B,P){return this.radius=Math.sqrt(A*A+P*P),this.theta=Math.atan2(A,P),this.y=B,this}clone(){return new this.constructor().copy(this)}},Zt=class w{constructor(A,B,P,Q){w.prototype.isMatrix2=!0,this.elements=[1,0,0,1],A!==void 0&&this.set(A,B,P,Q)}identity(){return this.set(1,0,0,1),this}fromArray(A,B=0){for(let P=0;P<4;P++)this.elements[P]=A[P+B];return this}set(A,B,P,Q){let D=this.elements;return D[0]=A,D[2]=B,D[1]=P,D[3]=Q,this}},a8=new HA,qt=class{constructor(A=new HA(1/0,1/0),B=new HA(-1/0,-1/0)){this.isBox2=!0,this.min=A,this.max=B}set(A,B){return this.min.copy(A),this.max.copy(B),this}setFromPoints(A){this.makeEmpty();for(let B=0,P=A.length;B<P;B++)this.expandByPoint(A[B]);return this}setFromCenterAndSize(A,B){let P=a8.copy(B).multiplyScalar(.5);return this.min.copy(A).sub(P),this.max.copy(A).add(P),this}clone(){return new this.constructor().copy(this)}copy(A){return this.min.copy(A.min),this.max.copy(A.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(A){return this.isEmpty()?A.set(0,0):A.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(A){return this.isEmpty()?A.set(0,0):A.subVectors(this.max,this.min)}expandByPoint(A){return this.min.min(A),this.max.max(A),this}expandByVector(A){return this.min.sub(A),this.max.add(A),this}expandByScalar(A){return this.min.addScalar(-A),this.max.addScalar(A),this}containsPoint(A){return A.x>=this.min.x&&A.x<=this.max.x&&A.y>=this.min.y&&A.y<=this.max.y}containsBox(A){return this.min.x<=A.min.x&&A.max.x<=this.max.x&&this.min.y<=A.min.y&&A.max.y<=this.max.y}getParameter(A,B){return B.set((A.x-this.min.x)/(this.max.x-this.min.x),(A.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(A){return A.max.x>=this.min.x&&A.min.x<=this.max.x&&A.max.y>=this.min.y&&A.min.y<=this.max.y}clampPoint(A,B){return B.copy(A).clamp(this.min,this.max)}distanceToPoint(A){return this.clampPoint(A,a8).distanceTo(A)}intersect(A){return this.min.max(A.min),this.max.min(A.max),this.isEmpty()&&this.makeEmpty(),this}union(A){return this.min.min(A.min),this.max.max(A.max),this}translate(A){return this.min.add(A),this.max.add(A),this}equals(A){return A.min.equals(this.min)&&A.max.equals(this.max)}},f8=new Y,Bt=new Y,kD=new Y,dD=new Y,js=new Y,jF=new Y,RF=new Y,_t=class{constructor(A=new Y,B=new Y){this.start=A,this.end=B}set(A,B){return this.start.copy(A),this.end.copy(B),this}copy(A){return this.start.copy(A.start),this.end.copy(A.end),this}getCenter(A){return A.addVectors(this.start,this.end).multiplyScalar(.5)}delta(A){return A.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(A,B){return this.delta(B).multiplyScalar(A).add(this.start)}closestPointToPointParameter(A,B){f8.subVectors(A,this.start),Bt.subVectors(this.end,this.start);let P=Bt.dot(Bt),D=Bt.dot(f8)/P;return B&&(D=_A(D,0,1)),D}closestPointToPoint(A,B,P){let Q=this.closestPointToPointParameter(A,B);return this.delta(P).multiplyScalar(Q).add(this.start)}distanceSqToLine3(A,B=jF,P=RF){let Q=10000000000000001e-32,D,g,E=this.start,e=A.start,C=this.end,t=A.end;kD.subVectors(C,E),dD.subVectors(t,e),js.subVectors(E,e);let o=kD.dot(kD),s=dD.dot(dD),n=dD.dot(js);if(o<=Q&&s<=Q)return B.copy(E),P.copy(e),B.sub(P),B.dot(B);if(o<=Q)D=0,g=n/s,g=_A(g,0,1);else{let i=kD.dot(js);if(s<=Q)g=0,D=_A(-i/o,0,1);else{let I=kD.dot(dD),h=o*s-I*I;h!==0?D=_A((I*n-i*s)/h,0,1):D=0,g=(I*D+n)/s,g<0?(g=0,D=_A(-i/o,0,1)):g>1&&(g=1,D=_A((I-i)/o,0,1))}}return B.copy(E).add(kD.multiplyScalar(D)),P.copy(e).add(dD.multiplyScalar(g)),B.sub(P),B.dot(B)}applyMatrix4(A){return this.start.applyMatrix4(A),this.end.applyMatrix4(A),this}equals(A){return A.start.equals(this.start)&&A.end.equals(this.end)}clone(){return new this.constructor().copy(this)}},H8=new Y,$t=class extends cB{constructor(A,B){super(),this.light=A,this.matrixAutoUpdate=!1,this.color=B,this.type="SpotLightHelper";let P=new QB,Q=[0,0,0,0,0,1,0,0,0,1,0,1,0,0,0,-1,0,1,0,0,0,0,1,1,0,0,0,0,-1,1];for(let g=0,E=1,e=32;g<e;g++,E++){let C=g/e*Math.PI*2,t=E/e*Math.PI*2;Q.push(Math.cos(C),Math.sin(C),1,Math.cos(t),Math.sin(t),1)}P.setAttribute("position",new yA(Q,3));let D=new AP({fog:!1,toneMapped:!1});this.cone=new vP(P,D),this.add(this.cone),this.update()}dispose(){this.cone.geometry.dispose(),this.cone.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),this.parent?(this.parent.updateWorldMatrix(!0),this.matrix.copy(this.parent.matrixWorld).invert().multiply(this.light.matrixWorld)):this.matrix.copy(this.light.matrixWorld),this.matrixWorld.copy(this.light.matrixWorld);let A=this.light.distance?this.light.distance:1e3,B=A*Math.tan(this.light.angle);this.cone.scale.set(B,B,A),H8.setFromMatrixPosition(this.light.target.matrixWorld),this.cone.lookAt(H8),this.color!==void 0?this.cone.material.color.set(this.color):this.cone.material.color.copy(this.light.color)}},qQ=new Y,Pt=new ZA,Rs=new ZA,Ao=class extends vP{constructor(A){let B=Uc(A),P=new QB,Q=[],D=[];for(let C=0;C<B.length;C++){let t=B[C];t.parent&&t.parent.isBone&&(Q.push(0,0,0),Q.push(0,0,0),D.push(0,0,0),D.push(0,0,0))}P.setAttribute("position",new yA(Q,3)),P.setAttribute("color",new yA(D,3));let g=new AP({vertexColors:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,transparent:!0});super(P,g),this.isSkeletonHelper=!0,this.type="SkeletonHelper",this.root=A,this.bones=B,this.matrix=A.matrixWorld,this.matrixAutoUpdate=!1;let E=new YA(255),e=new YA(65280);this.setColors(E,e)}updateMatrixWorld(A){let B=this.bones,P=this.geometry,Q=P.getAttribute("position");Rs.copy(this.root.matrixWorld).invert();for(let D=0,g=0;D<B.length;D++){let E=B[D];E.parent&&E.parent.isBone&&(Pt.multiplyMatrices(Rs,E.matrixWorld),qQ.setFromMatrixPosition(Pt),Q.setXYZ(g,qQ.x,qQ.y,qQ.z),Pt.multiplyMatrices(Rs,E.parent.matrixWorld),qQ.setFromMatrixPosition(Pt),Q.setXYZ(g+1,qQ.x,qQ.y,qQ.z),g+=2)}P.getAttribute("position").needsUpdate=!0,super.updateMatrixWorld(A)}setColors(A,B){let Q=this.geometry.getAttribute("color");for(let D=0;D<Q.count;D+=2)Q.setXYZ(D,A.r,A.g,A.b),Q.setXYZ(D+1,B.r,B.g,B.b);return Q.needsUpdate=!0,this}dispose(){this.geometry.dispose(),this.material.dispose()}};function Uc(w){let A=[];w.isBone===!0&&A.push(w);for(let B=0;B<w.children.length;B++)A.push(...Uc(w.children[B]));return A}var Bo=class extends zB{constructor(A,B,P){let Q=new gg(B,4,2),D=new wQ({wireframe:!0,fog:!1,toneMapped:!1});super(Q,D),this.light=A,this.color=P,this.type="PointLightHelper",this.matrix=this.light.matrixWorld,this.matrixAutoUpdate=!1,this.update()}dispose(){this.geometry.dispose(),this.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.color!==void 0?this.material.color.set(this.color):this.material.color.copy(this.light.color)}},uF=new Y,T8=new YA,U8=new YA,Po=class extends cB{constructor(A,B,P){super(),this.light=A,this.matrix=A.matrixWorld,this.matrixAutoUpdate=!1,this.color=P,this.type="HemisphereLightHelper";let Q=new Dg(B);Q.rotateY(Math.PI*.5),this.material=new wQ({wireframe:!0,fog:!1,toneMapped:!1}),this.color===void 0&&(this.material.vertexColors=!0);let D=Q.getAttribute("position"),g=new Float32Array(D.count*3);Q.setAttribute("color",new hB(g,3)),this.add(new zB(Q,this.material)),this.update()}dispose(){this.children[0].geometry.dispose(),this.children[0].material.dispose()}update(){let A=this.children[0];if(this.color!==void 0)this.material.color.set(this.color);else{let B=A.geometry.getAttribute("color");T8.copy(this.light.color),U8.copy(this.light.groundColor);for(let P=0,Q=B.count;P<Q;P++){let D=P<Q/2?T8:U8;B.setXYZ(P,D.r,D.g,D.b)}B.needsUpdate=!0}this.light.updateWorldMatrix(!0,!1),A.lookAt(uF.setFromMatrixPosition(this.light.matrixWorld).negate())}},Qo=class extends vP{constructor(A=10,B=10,P=4473924,Q=8947848){P=new YA(P),Q=new YA(Q);let D=B/2,g=A/B,E=A/2,e=[],C=[];for(let s=0,n=0,i=-E;s<=B;s++,i+=g){e.push(-E,0,i,E,0,i),e.push(i,0,-E,i,0,E);let I=s===D?P:Q;I.toArray(C,n),n+=3,I.toArray(C,n),n+=3,I.toArray(C,n),n+=3,I.toArray(C,n),n+=3}let t=new QB;t.setAttribute("position",new yA(e,3)),t.setAttribute("color",new yA(C,3));let o=new AP({vertexColors:!0,toneMapped:!1});super(t,o),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}},wo=class extends vP{constructor(A=10,B=16,P=8,Q=64,D=4473924,g=8947848){D=new YA(D),g=new YA(g);let E=[],e=[];if(B>1)for(let o=0;o<B;o++){let s=o/B*(Math.PI*2),n=Math.sin(s)*A,i=Math.cos(s)*A;E.push(0,0,0),E.push(n,0,i);let I=o&1?D:g;e.push(I.r,I.g,I.b),e.push(I.r,I.g,I.b)}for(let o=0;o<P;o++){let s=o&1?D:g,n=A-A/P*o;for(let i=0;i<Q;i++){let I=i/Q*(Math.PI*2),h=Math.sin(I)*n,c=Math.cos(I)*n;E.push(h,0,c),e.push(s.r,s.g,s.b),I=(i+1)/Q*(Math.PI*2),h=Math.sin(I)*n,c=Math.cos(I)*n,E.push(h,0,c),e.push(s.r,s.g,s.b)}}let C=new QB;C.setAttribute("position",new yA(E,3)),C.setAttribute("color",new yA(e,3));let t=new AP({vertexColors:!0,toneMapped:!1});super(C,t),this.type="PolarGridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}},l8=new Y,Qt=new Y,j8=new Y,Do=class extends cB{constructor(A,B,P){super(),this.light=A,this.matrix=A.matrixWorld,this.matrixAutoUpdate=!1,this.color=P,this.type="DirectionalLightHelper",B===void 0&&(B=1);let Q=new QB;Q.setAttribute("position",new yA([-B,B,0,B,B,0,B,-B,0,-B,-B,0,-B,B,0],3));let D=new AP({fog:!1,toneMapped:!1});this.lightPlane=new DQ(Q,D),this.add(this.lightPlane),Q=new QB,Q.setAttribute("position",new yA([0,0,0,0,0,1],3)),this.targetLine=new DQ(Q,D),this.add(this.targetLine),this.update()}dispose(){this.lightPlane.geometry.dispose(),this.lightPlane.material.dispose(),this.targetLine.geometry.dispose(),this.targetLine.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),l8.setFromMatrixPosition(this.light.matrixWorld),Qt.setFromMatrixPosition(this.light.target.matrixWorld),j8.subVectors(Qt,l8),this.lightPlane.lookAt(Qt),this.color!==void 0?(this.lightPlane.material.color.set(this.color),this.targetLine.material.color.set(this.color)):(this.lightPlane.material.color.copy(this.light.color),this.targetLine.material.color.copy(this.light.color)),this.targetLine.lookAt(Qt),this.targetLine.scale.z=j8.length()}},wt=new Y,pB=new Ow,go=class extends vP{constructor(A){let B=new QB,P=new AP({color:16777215,vertexColors:!0,toneMapped:!1}),Q=[],D=[],g={};E("n1","n2"),E("n2","n4"),E("n4","n3"),E("n3","n1"),E("f1","f2"),E("f2","f4"),E("f4","f3"),E("f3","f1"),E("n1","f1"),E("n2","f2"),E("n3","f3"),E("n4","f4"),E("p","n1"),E("p","n2"),E("p","n3"),E("p","n4"),E("u1","u2"),E("u2","u3"),E("u3","u1"),E("c","t"),E("p","c"),E("cn1","cn2"),E("cn3","cn4"),E("cf1","cf2"),E("cf3","cf4");function E(i,I){e(i),e(I)}function e(i){Q.push(0,0,0),D.push(0,0,0),g[i]===void 0&&(g[i]=[]),g[i].push(Q.length/3-1)}B.setAttribute("position",new yA(Q,3)),B.setAttribute("color",new yA(D,3)),super(B,P),this.type="CameraHelper",this.camera=A,this.camera.updateProjectionMatrix&&this.camera.updateProjectionMatrix(),this.matrix=A.matrixWorld,this.matrixAutoUpdate=!1,this.pointMap=g,this.update();let C=new YA(16755200),t=new YA(16711680),o=new YA(43775),s=new YA(16777215),n=new YA(3355443);this.setColors(C,t,o,s,n)}setColors(A,B,P,Q,D){let E=this.geometry.getAttribute("color");return E.setXYZ(0,A.r,A.g,A.b),E.setXYZ(1,A.r,A.g,A.b),E.setXYZ(2,A.r,A.g,A.b),E.setXYZ(3,A.r,A.g,A.b),E.setXYZ(4,A.r,A.g,A.b),E.setXYZ(5,A.r,A.g,A.b),E.setXYZ(6,A.r,A.g,A.b),E.setXYZ(7,A.r,A.g,A.b),E.setXYZ(8,A.r,A.g,A.b),E.setXYZ(9,A.r,A.g,A.b),E.setXYZ(10,A.r,A.g,A.b),E.setXYZ(11,A.r,A.g,A.b),E.setXYZ(12,A.r,A.g,A.b),E.setXYZ(13,A.r,A.g,A.b),E.setXYZ(14,A.r,A.g,A.b),E.setXYZ(15,A.r,A.g,A.b),E.setXYZ(16,A.r,A.g,A.b),E.setXYZ(17,A.r,A.g,A.b),E.setXYZ(18,A.r,A.g,A.b),E.setXYZ(19,A.r,A.g,A.b),E.setXYZ(20,A.r,A.g,A.b),E.setXYZ(21,A.r,A.g,A.b),E.setXYZ(22,A.r,A.g,A.b),E.setXYZ(23,A.r,A.g,A.b),E.setXYZ(24,B.r,B.g,B.b),E.setXYZ(25,B.r,B.g,B.b),E.setXYZ(26,B.r,B.g,B.b),E.setXYZ(27,B.r,B.g,B.b),E.setXYZ(28,B.r,B.g,B.b),E.setXYZ(29,B.r,B.g,B.b),E.setXYZ(30,B.r,B.g,B.b),E.setXYZ(31,B.r,B.g,B.b),E.setXYZ(32,P.r,P.g,P.b),E.setXYZ(33,P.r,P.g,P.b),E.setXYZ(34,P.r,P.g,P.b),E.setXYZ(35,P.r,P.g,P.b),E.setXYZ(36,P.r,P.g,P.b),E.setXYZ(37,P.r,P.g,P.b),E.setXYZ(38,Q.r,Q.g,Q.b),E.setXYZ(39,Q.r,Q.g,Q.b),E.setXYZ(40,D.r,D.g,D.b),E.setXYZ(41,D.r,D.g,D.b),E.setXYZ(42,D.r,D.g,D.b),E.setXYZ(43,D.r,D.g,D.b),E.setXYZ(44,D.r,D.g,D.b),E.setXYZ(45,D.r,D.g,D.b),E.setXYZ(46,D.r,D.g,D.b),E.setXYZ(47,D.r,D.g,D.b),E.setXYZ(48,D.r,D.g,D.b),E.setXYZ(49,D.r,D.g,D.b),E.needsUpdate=!0,this}update(){let A=this.geometry,B=this.pointMap,P=1,Q=1,D,g;if(pB.projectionMatrixInverse.copy(this.camera.projectionMatrixInverse),this.camera.reversedDepth===!0)D=1,g=0;else if(this.camera.coordinateSystem===HP)D=-1,g=1;else if(this.camera.coordinateSystem===vw)D=0,g=1;else throw new Error("THREE.CameraHelper.update(): Invalid coordinate system: "+this.camera.coordinateSystem);YB("c",B,A,pB,0,0,D),YB("t",B,A,pB,0,0,g),YB("n1",B,A,pB,-P,-Q,D),YB("n2",B,A,pB,P,-Q,D),YB("n3",B,A,pB,-P,Q,D),YB("n4",B,A,pB,P,Q,D),YB("f1",B,A,pB,-P,-Q,g),YB("f2",B,A,pB,P,-Q,g),YB("f3",B,A,pB,-P,Q,g),YB("f4",B,A,pB,P,Q,g),YB("u1",B,A,pB,P*.7,Q*1.1,D),YB("u2",B,A,pB,-P*.7,Q*1.1,D),YB("u3",B,A,pB,0,Q*2,D),YB("cf1",B,A,pB,-P,0,g),YB("cf2",B,A,pB,P,0,g),YB("cf3",B,A,pB,0,-Q,g),YB("cf4",B,A,pB,0,Q,g),YB("cn1",B,A,pB,-P,0,D),YB("cn2",B,A,pB,P,0,D),YB("cn3",B,A,pB,0,-Q,D),YB("cn4",B,A,pB,0,Q,D),A.getAttribute("position").needsUpdate=!0}dispose(){this.geometry.dispose(),this.material.dispose()}};function YB(w,A,B,P,Q,D,g){wt.set(Q,D,g).unproject(P);let E=A[w];if(E!==void 0){let e=B.getAttribute("position");for(let C=0,t=E.length;C<t;C++)e.setXYZ(E[C],wt.x,wt.y,wt.z)}}var Dt=new WB,Eo=class extends vP{constructor(A,B=16776960){let P=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),Q=new Float32Array(24),D=new QB;D.setIndex(new hB(P,1)),D.setAttribute("position",new hB(Q,3)),super(D,new AP({color:B,toneMapped:!1})),this.object=A,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(){if(this.object!==void 0&&Dt.setFromObject(this.object),Dt.isEmpty())return;let A=Dt.min,B=Dt.max,P=this.geometry.attributes.position,Q=P.array;Q[0]=B.x,Q[1]=B.y,Q[2]=B.z,Q[3]=A.x,Q[4]=B.y,Q[5]=B.z,Q[6]=A.x,Q[7]=A.y,Q[8]=B.z,Q[9]=B.x,Q[10]=A.y,Q[11]=B.z,Q[12]=B.x,Q[13]=B.y,Q[14]=A.z,Q[15]=A.x,Q[16]=B.y,Q[17]=A.z,Q[18]=A.x,Q[19]=A.y,Q[20]=A.z,Q[21]=B.x,Q[22]=A.y,Q[23]=A.z,P.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(A){return this.object=A,this.update(),this}copy(A,B){return super.copy(A,B),this.object=A.object,this}dispose(){this.geometry.dispose(),this.material.dispose()}},eo=class extends vP{constructor(A,B=16776960){let P=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),Q=[1,1,1,-1,1,1,-1,-1,1,1,-1,1,1,1,-1,-1,1,-1,-1,-1,-1,1,-1,-1],D=new QB;D.setIndex(new hB(P,1)),D.setAttribute("position",new yA(Q,3)),super(D,new AP({color:B,toneMapped:!1})),this.box=A,this.type="Box3Helper",this.geometry.computeBoundingSphere()}updateMatrixWorld(A){let B=this.box;B.isEmpty()||(B.getCenter(this.position),B.getSize(this.scale),this.scale.multiplyScalar(.5),super.updateMatrixWorld(A))}dispose(){this.geometry.dispose(),this.material.dispose()}},Co=class extends DQ{constructor(A,B=1,P=16776960){let Q=P,D=[1,-1,0,-1,1,0,-1,-1,0,1,1,0,-1,1,0,-1,-1,0,1,-1,0,1,1,0],g=new QB;g.setAttribute("position",new yA(D,3)),g.computeBoundingSphere(),super(g,new AP({color:Q,toneMapped:!1})),this.type="PlaneHelper",this.plane=A,this.size=B;let E=[1,1,0,-1,1,0,-1,-1,0,1,1,0,-1,-1,0,1,-1,0],e=new QB;e.setAttribute("position",new yA(E,3)),e.computeBoundingSphere(),this.add(new zB(e,new wQ({color:Q,opacity:.2,transparent:!0,depthWrite:!1,toneMapped:!1})))}updateMatrixWorld(A){this.position.set(0,0,0),this.scale.set(.5*this.size,.5*this.size,1),this.lookAt(this.plane.normal),this.translateZ(-this.plane.constant),super.updateMatrixWorld(A)}dispose(){this.geometry.dispose(),this.material.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}},R8=new Y,gt,us,to=class extends cB{constructor(A=new Y(0,0,1),B=new Y(0,0,0),P=1,Q=16776960,D=P*.2,g=D*.2){super(),this.type="ArrowHelper",gt===void 0&&(gt=new QB,gt.setAttribute("position",new yA([0,0,0,0,1,0],3)),us=new _D(.5,1,5,1),us.translate(0,-.5,0)),this.position.copy(B),this.line=new DQ(gt,new AP({color:Q,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new zB(us,new wQ({color:Q,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(A),this.setLength(P,D,g)}setDirection(A){if(A.y>.99999)this.quaternion.set(0,0,0,1);else if(A.y<-.99999)this.quaternion.set(1,0,0,0);else{R8.set(A.z,0,-A.x).normalize();let B=Math.acos(A.y);this.quaternion.setFromAxisAngle(R8,B)}}setLength(A,B=A*.2,P=B*.2){this.line.scale.set(1,Math.max(1e-4,A-B),1),this.line.updateMatrix(),this.cone.scale.set(P,B,P),this.cone.position.y=A,this.cone.updateMatrix()}setColor(A){this.line.material.color.set(A),this.cone.material.color.set(A)}copy(A){return super.copy(A,!1),this.line.copy(A.line),this.cone.copy(A.cone),this}dispose(){this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}},oo=class extends vP{constructor(A=1){let B=[0,0,0,A,0,0,0,0,0,0,A,0,0,0,0,0,0,A],P=[1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],Q=new QB;Q.setAttribute("position",new yA(B,3)),Q.setAttribute("color",new yA(P,3));let D=new AP({vertexColors:!0,toneMapped:!1});super(Q,D),this.type="AxesHelper"}setColors(A,B,P){let Q=new YA,D=this.geometry.attributes.color.array;return Q.set(A),Q.toArray(D,0),Q.toArray(D,3),Q.set(B),Q.toArray(D,6),Q.toArray(D,9),Q.set(P),Q.toArray(D,12),Q.toArray(D,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){this.geometry.dispose(),this.material.dispose()}},so=class{constructor(){this.type="ShapePath",this.color=new YA,this.subPaths=[],this.currentPath=null}moveTo(A,B){return this.currentPath=new bw,this.subPaths.push(this.currentPath),this.currentPath.moveTo(A,B),this}lineTo(A,B){return this.currentPath.lineTo(A,B),this}quadraticCurveTo(A,B,P,Q){return this.currentPath.quadraticCurveTo(A,B,P,Q),this}bezierCurveTo(A,B,P,Q,D,g){return this.currentPath.bezierCurveTo(A,B,P,Q,D,g),this}splineThru(A){return this.currentPath.splineThru(A),this}toShapes(A){function B(c){let r=[];for(let F=0,M=c.length;F<M;F++){let j=c[F],U=new iQ;U.curves=j.curves,r.push(U)}return r}function P(c,r){let F=r.length,M=!1;for(let j=F-1,U=0;U<F;j=U++){let d=r[j],p=r[U],f=p.x-d.x,a=p.y-d.y;if(Math.abs(a)>Number.EPSILON){if(a<0&&(d=r[U],f=-f,p=r[j],a=-a),c.y<d.y||c.y>p.y)continue;if(c.y===d.y){if(c.x===d.x)return!0}else{let k=a*(c.x-d.x)-f*(c.y-d.y);if(k===0)return!0;if(k<0)continue;M=!M}}else{if(c.y!==d.y)continue;if(p.x<=c.x&&c.x<=d.x||d.x<=c.x&&c.x<=p.x)return!0}}return M}let Q=bP.isClockWise,D=this.subPaths;if(D.length===0)return[];let g,E,e,C=[];if(D.length===1)return E=D[0],e=new iQ,e.curves=E.curves,C.push(e),C;let t=!Q(D[0].getPoints());t=A?!t:t;let o=[],s=[],n=[],i=0,I;s[i]=void 0,n[i]=[];for(let c=0,r=D.length;c<r;c++)E=D[c],I=E.getPoints(),g=Q(I),g=A?!g:g,g?(!t&&s[i]&&i++,s[i]={s:new iQ,p:I},s[i].s.curves=E.curves,t&&i++,n[i]=[]):n[i].push({h:E,p:I[0]});if(!s[0])return B(D);if(s.length>1){let c=!1,r=0;for(let F=0,M=s.length;F<M;F++)o[F]=[];for(let F=0,M=s.length;F<M;F++){let j=n[F];for(let U=0;U<j.length;U++){let d=j[U],p=!0;for(let f=0;f<s.length;f++)P(d.p,s[f].p)&&(F!==f&&r++,p?(p=!1,o[f].push(d)):c=!0);p&&o[F].push(d)}}r>0&&c===!1&&(n=o)}let h;for(let c=0,r=s.length;c<r;c++){e=s[c].s,C.push(e),h=n[c];for(let F=0,M=h.length;F<M;F++)e.holes.push(h[F].h)}return C}},no=class extends dP{constructor(A,B=null){super(),this.object=A,this.domElement=B,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(A){if(A===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=A}disconnect(){}dispose(){}update(){}};function xF(w,A){let B=w.image&&w.image.width?w.image.width/w.image.height:1;return B>A?(w.repeat.x=1,w.repeat.y=B/A,w.offset.x=0,w.offset.y=(1-w.repeat.y)/2):(w.repeat.x=A/B,w.repeat.y=1,w.offset.x=(1-w.repeat.x)/2,w.offset.y=0),w}function zF(w,A){let B=w.image&&w.image.width?w.image.width/w.image.height:1;return B>A?(w.repeat.x=A/B,w.repeat.y=1,w.offset.x=(1-w.repeat.x)/2,w.offset.y=0):(w.repeat.x=1,w.repeat.y=B/A,w.offset.x=0,w.offset.y=(1-w.repeat.y)/2),w}function kF(w){return w.repeat.x=1,w.repeat.y=1,w.offset.x=0,w.offset.y=0,w}function zo(w,A,B,P){let Q=dF(P);switch(B){case Uo:return w*A;case ue:return w*A/Q.components*Q.byteLength;case Fg:return w*A/Q.components*Q.byteLength;case jo:return w*A*2/Q.components*Q.byteLength;case xe:return w*A*2/Q.components*Q.byteLength;case lo:return w*A*3/Q.components*Q.byteLength;case eP:return w*A*4/Q.components*Q.byteLength;case ze:return w*A*4/Q.components*Q.byteLength;case Mg:case ag:return Math.floor((w+3)/4)*Math.floor((A+3)/4)*8;case fg:case Hg:return Math.floor((w+3)/4)*Math.floor((A+3)/4)*16;case de:case ve:return Math.max(w,16)*Math.max(A,8)/4;case ke:case pe:return Math.max(w,8)*Math.max(A,8)/2;case Ye:case Ge:return Math.floor((w+3)/4)*Math.floor((A+3)/4)*8;case Ne:return Math.floor((w+3)/4)*Math.floor((A+3)/4)*16;case Se:return Math.floor((w+3)/4)*Math.floor((A+3)/4)*16;case Oe:return Math.floor((w+4)/5)*Math.floor((A+3)/4)*16;case Le:return Math.floor((w+4)/5)*Math.floor((A+4)/5)*16;case ye:return Math.floor((w+5)/6)*Math.floor((A+4)/5)*16;case We:return Math.floor((w+5)/6)*Math.floor((A+5)/6)*16;case me:return Math.floor((w+7)/8)*Math.floor((A+4)/5)*16;case be:return Math.floor((w+7)/8)*Math.floor((A+5)/6)*16;case Ke:return Math.floor((w+7)/8)*Math.floor((A+7)/8)*16;case Je:return Math.floor((w+9)/10)*Math.floor((A+4)/5)*16;case Xe:return Math.floor((w+9)/10)*Math.floor((A+5)/6)*16;case Ve:return Math.floor((w+9)/10)*Math.floor((A+7)/8)*16;case Ze:return Math.floor((w+9)/10)*Math.floor((A+9)/10)*16;case qe:return Math.floor((w+11)/12)*Math.floor((A+9)/10)*16;case _e:return Math.floor((w+11)/12)*Math.floor((A+11)/12)*16;case $e:case AC:case BC:return Math.ceil(w/4)*Math.ceil(A/4)*16;case PC:case QC:return Math.ceil(w/4)*Math.ceil(A/4)*8;case wC:case DC:return Math.ceil(w/4)*Math.ceil(A/4)*16}throw new Error(`Unable to determine texture byte length for ${B} format.`)}function dF(w){switch(w){case JP:case ao:return{byteLength:1,components:1};case qw:case fo:case _w:return{byteLength:2,components:1};case je:case Re:return{byteLength:2,components:4};case aQ:case le:case rP:return{byteLength:4,components:1};case Ho:case To:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${w}.`)}var io=class{static contain(A,B){return xF(A,B)}static cover(A,B){return zF(A,B)}static fill(A){return kF(A)}static getByteLength(A,B,P,Q){return zo(A,B,P,Q)}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Vc(){let w=null,A=!1,B=null,P=null;function Q(D,g){B(D,g),P=w.requestAnimationFrame(Q)}return{start:function(){A!==!0&&B!==null&&(P=w.requestAnimationFrame(Q),A=!0)},stop:function(){w.cancelAnimationFrame(P),A=!1},setAnimationLoop:function(D){B=D},setContext:function(D){w=D}}}function pF(w){let A=new WeakMap;function B(E,e){let C=E.array,t=E.usage,o=C.byteLength,s=w.createBuffer();w.bindBuffer(e,s),w.bufferData(e,C,t),E.onUploadCallback();let n;if(C instanceof Float32Array)n=w.FLOAT;else if(typeof Float16Array<"u"&&C instanceof Float16Array)n=w.HALF_FLOAT;else if(C instanceof Uint16Array)E.isFloat16BufferAttribute?n=w.HALF_FLOAT:n=w.UNSIGNED_SHORT;else if(C instanceof Int16Array)n=w.SHORT;else if(C instanceof Uint32Array)n=w.UNSIGNED_INT;else if(C instanceof Int32Array)n=w.INT;else if(C instanceof Int8Array)n=w.BYTE;else if(C instanceof Uint8Array)n=w.UNSIGNED_BYTE;else if(C instanceof Uint8ClampedArray)n=w.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+C);return{buffer:s,type:n,bytesPerElement:C.BYTES_PER_ELEMENT,version:E.version,size:o}}function P(E,e,C){let t=e.array,o=e.updateRanges;if(w.bindBuffer(C,E),o.length===0)w.bufferSubData(C,0,t);else{o.sort((n,i)=>n.start-i.start);let s=0;for(let n=1;n<o.length;n++){let i=o[s],I=o[n];I.start<=i.start+i.count+1?i.count=Math.max(i.count,I.start+I.count-i.start):(++s,o[s]=I)}o.length=s+1;for(let n=0,i=o.length;n<i;n++){let I=o[n];w.bufferSubData(C,I.start*t.BYTES_PER_ELEMENT,t,I.start,I.count)}e.clearUpdateRanges()}e.onUploadCallback()}function Q(E){return E.isInterleavedBufferAttribute&&(E=E.data),A.get(E)}function D(E){E.isInterleavedBufferAttribute&&(E=E.data);let e=A.get(E);e&&(w.deleteBuffer(e.buffer),A.delete(E))}function g(E,e){if(E.isInterleavedBufferAttribute&&(E=E.data),E.isGLBufferAttribute){let t=A.get(E);(!t||t.version<E.version)&&A.set(E,{buffer:E.buffer,type:E.type,bytesPerElement:E.elementSize,version:E.version});return}let C=A.get(E);if(C===void 0)A.set(E,B(E,e));else if(C.version<E.version){if(C.size!==E.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");P(C.buffer,E,e),C.version=E.version}}return{get:Q,remove:D,update:g}}var vF=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,YF=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,GF=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,NF=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,SF=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,OF=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,LF=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,yF=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,WF=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,mF=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,bF=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,KF=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,JF=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,XF=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,VF=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,ZF=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,qF=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,_F=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$F=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,AM=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,BM=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,PM=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,QM=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,wM=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,DM=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,gM=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,EM=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,eM=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,CM=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,tM=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,oM="gl_FragColor = linearToOutputTexel( gl_FragColor );",sM=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,nM=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,iM=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,cM=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,hM=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,IM=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,rM=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,FM=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,MM=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,aM=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,fM=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,HM=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,TM=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,UM=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lM=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,jM=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,RM=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,uM=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,xM=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,zM=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,kM=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,dM=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,pM=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,vM=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,YM=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,GM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,NM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,SM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,OM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,LM=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,yM=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,WM=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,mM=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,bM=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,KM=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,JM=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,XM=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,VM=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ZM=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,qM=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_M=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,$M=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Aa=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ba=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Pa=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Qa=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,wa=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Da=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ga=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ea=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ea=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ca=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,ta=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,oa=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,sa=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,na=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ia=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ca=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ha=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Ia=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,ra=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Fa=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Ma=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,aa=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,fa=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ha=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Ta=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ua=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,la=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ja=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ra=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,ua=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,xa=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,za=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,ka=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,da=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,pa=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,va=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ya=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ga=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Na=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sa=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Oa=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,La=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,ya=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Wa=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,ma=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ba=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ka=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Ja=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Xa=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Va=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Za=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,qa=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,_a=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,$a=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,A0=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,B0=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,P0=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Q0=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,w0=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,D0=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,g0=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,E0=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,e0=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,C0=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,t0=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,o0=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,s0=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,n0=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,EB={alphahash_fragment:vF,alphahash_pars_fragment:YF,alphamap_fragment:GF,alphamap_pars_fragment:NF,alphatest_fragment:SF,alphatest_pars_fragment:OF,aomap_fragment:LF,aomap_pars_fragment:yF,batching_pars_vertex:WF,batching_vertex:mF,begin_vertex:bF,beginnormal_vertex:KF,bsdfs:JF,iridescence_fragment:XF,bumpmap_pars_fragment:VF,clipping_planes_fragment:ZF,clipping_planes_pars_fragment:qF,clipping_planes_pars_vertex:_F,clipping_planes_vertex:$F,color_fragment:AM,color_pars_fragment:BM,color_pars_vertex:PM,color_vertex:QM,common:wM,cube_uv_reflection_fragment:DM,defaultnormal_vertex:gM,displacementmap_pars_vertex:EM,displacementmap_vertex:eM,emissivemap_fragment:CM,emissivemap_pars_fragment:tM,colorspace_fragment:oM,colorspace_pars_fragment:sM,envmap_fragment:nM,envmap_common_pars_fragment:iM,envmap_pars_fragment:cM,envmap_pars_vertex:hM,envmap_physical_pars_fragment:jM,envmap_vertex:IM,fog_vertex:rM,fog_pars_vertex:FM,fog_fragment:MM,fog_pars_fragment:aM,gradientmap_pars_fragment:fM,lightmap_pars_fragment:HM,lights_lambert_fragment:TM,lights_lambert_pars_fragment:UM,lights_pars_begin:lM,lights_toon_fragment:RM,lights_toon_pars_fragment:uM,lights_phong_fragment:xM,lights_phong_pars_fragment:zM,lights_physical_fragment:kM,lights_physical_pars_fragment:dM,lights_fragment_begin:pM,lights_fragment_maps:vM,lights_fragment_end:YM,logdepthbuf_fragment:GM,logdepthbuf_pars_fragment:NM,logdepthbuf_pars_vertex:SM,logdepthbuf_vertex:OM,map_fragment:LM,map_pars_fragment:yM,map_particle_fragment:WM,map_particle_pars_fragment:mM,metalnessmap_fragment:bM,metalnessmap_pars_fragment:KM,morphinstance_vertex:JM,morphcolor_vertex:XM,morphnormal_vertex:VM,morphtarget_pars_vertex:ZM,morphtarget_vertex:qM,normal_fragment_begin:_M,normal_fragment_maps:$M,normal_pars_fragment:Aa,normal_pars_vertex:Ba,normal_vertex:Pa,normalmap_pars_fragment:Qa,clearcoat_normal_fragment_begin:wa,clearcoat_normal_fragment_maps:Da,clearcoat_pars_fragment:ga,iridescence_pars_fragment:Ea,opaque_fragment:ea,packing:Ca,premultiplied_alpha_fragment:ta,project_vertex:oa,dithering_fragment:sa,dithering_pars_fragment:na,roughnessmap_fragment:ia,roughnessmap_pars_fragment:ca,shadowmap_pars_fragment:ha,shadowmap_pars_vertex:Ia,shadowmap_vertex:ra,shadowmask_pars_fragment:Fa,skinbase_vertex:Ma,skinning_pars_vertex:aa,skinning_vertex:fa,skinnormal_vertex:Ha,specularmap_fragment:Ta,specularmap_pars_fragment:Ua,tonemapping_fragment:la,tonemapping_pars_fragment:ja,transmission_fragment:Ra,transmission_pars_fragment:ua,uv_pars_fragment:xa,uv_pars_vertex:za,uv_vertex:ka,worldpos_vertex:da,background_vert:pa,background_frag:va,backgroundCube_vert:Ya,backgroundCube_frag:Ga,cube_vert:Na,cube_frag:Sa,depth_vert:Oa,depth_frag:La,distanceRGBA_vert:ya,distanceRGBA_frag:Wa,equirect_vert:ma,equirect_frag:ba,linedashed_vert:Ka,linedashed_frag:Ja,meshbasic_vert:Xa,meshbasic_frag:Va,meshlambert_vert:Za,meshlambert_frag:qa,meshmatcap_vert:_a,meshmatcap_frag:$a,meshnormal_vert:A0,meshnormal_frag:B0,meshphong_vert:P0,meshphong_frag:Q0,meshphysical_vert:w0,meshphysical_frag:D0,meshtoon_vert:g0,meshtoon_frag:E0,points_vert:e0,points_frag:C0,shadow_vert:t0,shadow_frag:o0,sprite_vert:s0,sprite_frag:n0},GA={common:{diffuse:{value:new YA(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new PB},alphaMap:{value:null},alphaMapTransform:{value:new PB},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new PB}},envmap:{envMap:{value:null},envMapRotation:{value:new PB},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new PB}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new PB}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new PB},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new PB},normalScale:{value:new HA(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new PB},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new PB}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new PB}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new PB}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new YA(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new YA(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new PB},alphaTest:{value:0},uvTransform:{value:new PB}},sprite:{diffuse:{value:new YA(16777215)},opacity:{value:1},center:{value:new HA(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new PB},alphaMap:{value:null},alphaMapTransform:{value:new PB},alphaTest:{value:0}}},eQ={basic:{uniforms:oP([GA.common,GA.specularmap,GA.envmap,GA.aomap,GA.lightmap,GA.fog]),vertexShader:EB.meshbasic_vert,fragmentShader:EB.meshbasic_frag},lambert:{uniforms:oP([GA.common,GA.specularmap,GA.envmap,GA.aomap,GA.lightmap,GA.emissivemap,GA.bumpmap,GA.normalmap,GA.displacementmap,GA.fog,GA.lights,{emissive:{value:new YA(0)}}]),vertexShader:EB.meshlambert_vert,fragmentShader:EB.meshlambert_frag},phong:{uniforms:oP([GA.common,GA.specularmap,GA.envmap,GA.aomap,GA.lightmap,GA.emissivemap,GA.bumpmap,GA.normalmap,GA.displacementmap,GA.fog,GA.lights,{emissive:{value:new YA(0)},specular:{value:new YA(1118481)},shininess:{value:30}}]),vertexShader:EB.meshphong_vert,fragmentShader:EB.meshphong_frag},standard:{uniforms:oP([GA.common,GA.envmap,GA.aomap,GA.lightmap,GA.emissivemap,GA.bumpmap,GA.normalmap,GA.displacementmap,GA.roughnessmap,GA.metalnessmap,GA.fog,GA.lights,{emissive:{value:new YA(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:EB.meshphysical_vert,fragmentShader:EB.meshphysical_frag},toon:{uniforms:oP([GA.common,GA.aomap,GA.lightmap,GA.emissivemap,GA.bumpmap,GA.normalmap,GA.displacementmap,GA.gradientmap,GA.fog,GA.lights,{emissive:{value:new YA(0)}}]),vertexShader:EB.meshtoon_vert,fragmentShader:EB.meshtoon_frag},matcap:{uniforms:oP([GA.common,GA.bumpmap,GA.normalmap,GA.displacementmap,GA.fog,{matcap:{value:null}}]),vertexShader:EB.meshmatcap_vert,fragmentShader:EB.meshmatcap_frag},points:{uniforms:oP([GA.points,GA.fog]),vertexShader:EB.points_vert,fragmentShader:EB.points_frag},dashed:{uniforms:oP([GA.common,GA.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:EB.linedashed_vert,fragmentShader:EB.linedashed_frag},depth:{uniforms:oP([GA.common,GA.displacementmap]),vertexShader:EB.depth_vert,fragmentShader:EB.depth_frag},normal:{uniforms:oP([GA.common,GA.bumpmap,GA.normalmap,GA.displacementmap,{opacity:{value:1}}]),vertexShader:EB.meshnormal_vert,fragmentShader:EB.meshnormal_frag},sprite:{uniforms:oP([GA.sprite,GA.fog]),vertexShader:EB.sprite_vert,fragmentShader:EB.sprite_frag},background:{uniforms:{uvTransform:{value:new PB},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:EB.background_vert,fragmentShader:EB.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new PB}},vertexShader:EB.backgroundCube_vert,fragmentShader:EB.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:EB.cube_vert,fragmentShader:EB.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:EB.equirect_vert,fragmentShader:EB.equirect_frag},distanceRGBA:{uniforms:oP([GA.common,GA.displacementmap,{referencePosition:{value:new Y},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:EB.distanceRGBA_vert,fragmentShader:EB.distanceRGBA_frag},shadow:{uniforms:oP([GA.lights,GA.fog,{color:{value:new YA(0)},opacity:{value:1}}]),vertexShader:EB.shadow_vert,fragmentShader:EB.shadow_frag}};eQ.physical={uniforms:oP([eQ.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new PB},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new PB},clearcoatNormalScale:{value:new HA(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new PB},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new PB},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new PB},sheen:{value:0},sheenColor:{value:new YA(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new PB},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new PB},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new PB},transmissionSamplerSize:{value:new HA},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new PB},attenuationDistance:{value:0},attenuationColor:{value:new YA(0)},specularColor:{value:new YA(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new PB},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new PB},anisotropyVector:{value:new HA},anisotropyMap:{value:null},anisotropyMapTransform:{value:new PB}}]),vertexShader:EB.meshphysical_vert,fragmentShader:EB.meshphysical_frag};var ko={r:0,b:0,g:0},PD=new TP,i0=new ZA;function c0(w,A,B,P,Q,D,g){let E=new YA(0),e=D===!0?0:1,C,t,o=null,s=0,n=null;function i(F){let M=F.isScene===!0?F.background:null;return M&&M.isTexture&&(M=(F.backgroundBlurriness>0?B:A).get(M)),M}function I(F){let M=!1,j=i(F);j===null?c(E,e):j&&j.isColor&&(c(j,1),M=!0);let U=w.xr.getEnvironmentBlendMode();U==="additive"?P.buffers.color.setClear(0,0,0,1,g):U==="alpha-blend"&&P.buffers.color.setClear(0,0,0,0,g),(w.autoClear||M)&&(P.buffers.depth.setTest(!0),P.buffers.depth.setMask(!0),P.buffers.color.setMask(!0),w.clear(w.autoClearColor,w.autoClearDepth,w.autoClearStencil))}function h(F,M){let j=i(M);j&&(j.isCubeTexture||j.mapping===Vw)?(t===void 0&&(t=new zB(new Dw(1,1,1),new CP({name:"BackgroundCubeMaterial",uniforms:BD(eQ.backgroundCube.uniforms),vertexShader:eQ.backgroundCube.vertexShader,fragmentShader:eQ.backgroundCube.fragmentShader,side:tP,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),t.geometry.deleteAttribute("normal"),t.geometry.deleteAttribute("uv"),t.onBeforeRender=function(U,d,p){this.matrixWorld.copyPosition(p.matrixWorld)},Object.defineProperty(t.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),Q.update(t)),PD.copy(M.backgroundRotation),PD.x*=-1,PD.y*=-1,PD.z*=-1,j.isCubeTexture&&j.isRenderTargetTexture===!1&&(PD.y*=-1,PD.z*=-1),t.material.uniforms.envMap.value=j,t.material.uniforms.flipEnvMap.value=j.isCubeTexture&&j.isRenderTargetTexture===!1?-1:1,t.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,t.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,t.material.uniforms.backgroundRotation.value.setFromMatrix4(i0.makeRotationFromEuler(PD)),t.material.toneMapped=oB.getTransfer(j.colorSpace)!==rB,(o!==j||s!==j.version||n!==w.toneMapping)&&(t.material.needsUpdate=!0,o=j,s=j.version,n=w.toneMapping),t.layers.enableAll(),F.unshift(t,t.geometry,t.material,0,0,null)):j&&j.isTexture&&(C===void 0&&(C=new zB(new Jw(2,2),new CP({name:"BackgroundMaterial",uniforms:BD(eQ.background.uniforms),vertexShader:eQ.background.vertexShader,fragmentShader:eQ.background.fragmentShader,side:cQ,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),C.geometry.deleteAttribute("normal"),Object.defineProperty(C.material,"map",{get:function(){return this.uniforms.t2D.value}}),Q.update(C)),C.material.uniforms.t2D.value=j,C.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,C.material.toneMapped=oB.getTransfer(j.colorSpace)!==rB,j.matrixAutoUpdate===!0&&j.updateMatrix(),C.material.uniforms.uvTransform.value.copy(j.matrix),(o!==j||s!==j.version||n!==w.toneMapping)&&(C.material.needsUpdate=!0,o=j,s=j.version,n=w.toneMapping),C.layers.enableAll(),F.unshift(C,C.geometry,C.material,0,0,null))}function c(F,M){F.getRGB(ko,Gn(w)),P.buffers.color.setClear(ko.r,ko.g,ko.b,M,g)}function r(){t!==void 0&&(t.geometry.dispose(),t.material.dispose(),t=void 0),C!==void 0&&(C.geometry.dispose(),C.material.dispose(),C=void 0)}return{getClearColor:function(){return E},setClearColor:function(F,M=1){E.set(F),e=M,c(E,e)},getClearAlpha:function(){return e},setClearAlpha:function(F){e=F,c(E,e)},render:I,addToRenderList:h,dispose:r}}function h0(w,A){let B=w.getParameter(w.MAX_VERTEX_ATTRIBS),P={},Q=s(null),D=Q,g=!1;function E(a,k,O,V,Z){let PA=!1,T=o(V,O,k);D!==T&&(D=T,C(D.object)),PA=n(a,V,O,Z),PA&&i(a,V,O,Z),Z!==null&&A.update(Z,w.ELEMENT_ARRAY_BUFFER),(PA||g)&&(g=!1,M(a,k,O,V),Z!==null&&w.bindBuffer(w.ELEMENT_ARRAY_BUFFER,A.get(Z).buffer))}function e(){return w.createVertexArray()}function C(a){return w.bindVertexArray(a)}function t(a){return w.deleteVertexArray(a)}function o(a,k,O){let V=O.wireframe===!0,Z=P[a.id];Z===void 0&&(Z={},P[a.id]=Z);let PA=Z[k.id];PA===void 0&&(PA={},Z[k.id]=PA);let T=PA[V];return T===void 0&&(T=s(e()),PA[V]=T),T}function s(a){let k=[],O=[],V=[];for(let Z=0;Z<B;Z++)k[Z]=0,O[Z]=0,V[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:O,attributeDivisors:V,object:a,attributes:{},index:null}}function n(a,k,O,V){let Z=D.attributes,PA=k.attributes,T=0,N=O.getAttributes();for(let G in N)if(N[G].location>=0){let m=Z[G],BA=PA[G];if(BA===void 0&&(G==="instanceMatrix"&&a.instanceMatrix&&(BA=a.instanceMatrix),G==="instanceColor"&&a.instanceColor&&(BA=a.instanceColor)),m===void 0||m.attribute!==BA||BA&&m.data!==BA.data)return!0;T++}return D.attributesNum!==T||D.index!==V}function i(a,k,O,V){let Z={},PA=k.attributes,T=0,N=O.getAttributes();for(let G in N)if(N[G].location>=0){let m=PA[G];m===void 0&&(G==="instanceMatrix"&&a.instanceMatrix&&(m=a.instanceMatrix),G==="instanceColor"&&a.instanceColor&&(m=a.instanceColor));let BA={};BA.attribute=m,m&&m.data&&(BA.data=m.data),Z[G]=BA,T++}D.attributes=Z,D.attributesNum=T,D.index=V}function I(){let a=D.newAttributes;for(let k=0,O=a.length;k<O;k++)a[k]=0}function h(a){c(a,0)}function c(a,k){let O=D.newAttributes,V=D.enabledAttributes,Z=D.attributeDivisors;O[a]=1,V[a]===0&&(w.enableVertexAttribArray(a),V[a]=1),Z[a]!==k&&(w.vertexAttribDivisor(a,k),Z[a]=k)}function r(){let a=D.newAttributes,k=D.enabledAttributes;for(let O=0,V=k.length;O<V;O++)k[O]!==a[O]&&(w.disableVertexAttribArray(O),k[O]=0)}function F(a,k,O,V,Z,PA,T){T===!0?w.vertexAttribIPointer(a,k,O,Z,PA):w.vertexAttribPointer(a,k,O,V,Z,PA)}function M(a,k,O,V){I();let Z=V.attributes,PA=O.getAttributes(),T=k.defaultAttributeValues;for(let N in PA){let G=PA[N];if(G.location>=0){let l=Z[N];if(l===void 0&&(N==="instanceMatrix"&&a.instanceMatrix&&(l=a.instanceMatrix),N==="instanceColor"&&a.instanceColor&&(l=a.instanceColor)),l!==void 0){let m=l.normalized,BA=l.itemSize,X=A.get(l);if(X===void 0)continue;let nA=X.buffer,hA=X.type,IA=X.bytesPerElement,b=hA===w.INT||hA===w.UNSIGNED_INT||l.gpuType===le;if(l.isInterleavedBufferAttribute){let W=l.data,eA=W.stride,aA=l.offset;if(W.isInstancedInterleavedBuffer){for(let v=0;v<G.locationSize;v++)c(G.location+v,W.meshPerAttribute);a.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let v=0;v<G.locationSize;v++)h(G.location+v);w.bindBuffer(w.ARRAY_BUFFER,nA);for(let v=0;v<G.locationSize;v++)F(G.location+v,BA/G.locationSize,hA,m,eA*IA,(aA+BA/G.locationSize*v)*IA,b)}else{if(l.isInstancedBufferAttribute){for(let W=0;W<G.locationSize;W++)c(G.location+W,l.meshPerAttribute);a.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=l.meshPerAttribute*l.count)}else for(let W=0;W<G.locationSize;W++)h(G.location+W);w.bindBuffer(w.ARRAY_BUFFER,nA);for(let W=0;W<G.locationSize;W++)F(G.location+W,BA/G.locationSize,hA,m,BA*IA,BA/G.locationSize*W*IA,b)}}else if(T!==void 0){let m=T[N];if(m!==void 0)switch(m.length){case 2:w.vertexAttrib2fv(G.location,m);break;case 3:w.vertexAttrib3fv(G.location,m);break;case 4:w.vertexAttrib4fv(G.location,m);break;default:w.vertexAttrib1fv(G.location,m)}}}}r()}function j(){p();for(let a in P){let k=P[a];for(let O in k){let V=k[O];for(let Z in V)t(V[Z].object),delete V[Z];delete k[O]}delete P[a]}}function U(a){if(P[a.id]===void 0)return;let k=P[a.id];for(let O in k){let V=k[O];for(let Z in V)t(V[Z].object),delete V[Z];delete k[O]}delete P[a.id]}function d(a){for(let k in P){let O=P[k];if(O[a.id]===void 0)continue;let V=O[a.id];for(let Z in V)t(V[Z].object),delete V[Z];delete O[a.id]}}function p(){f(),g=!0,D!==Q&&(D=Q,C(D.object))}function f(){Q.geometry=null,Q.program=null,Q.wireframe=!1}return{setup:E,reset:p,resetDefaultState:f,dispose:j,releaseStatesOfGeometry:U,releaseStatesOfProgram:d,initAttributes:I,enableAttribute:h,disableUnusedAttributes:r}}function I0(w,A,B){let P;function Q(C){P=C}function D(C,t){w.drawArrays(P,C,t),B.update(t,P,1)}function g(C,t,o){o!==0&&(w.drawArraysInstanced(P,C,t,o),B.update(t,P,o))}function E(C,t,o){if(o===0)return;A.get("WEBGL_multi_draw").multiDrawArraysWEBGL(P,C,0,t,0,o);let n=0;for(let i=0;i<o;i++)n+=t[i];B.update(n,P,1)}function e(C,t,o,s){if(o===0)return;let n=A.get("WEBGL_multi_draw");if(n===null)for(let i=0;i<C.length;i++)g(C[i],t[i],s[i]);else{n.multiDrawArraysInstancedWEBGL(P,C,0,t,0,s,0,o);let i=0;for(let I=0;I<o;I++)i+=t[I]*s[I];B.update(i,P,1)}}this.setMode=Q,this.render=D,this.renderInstances=g,this.renderMultiDraw=E,this.renderMultiDrawInstances=e}function r0(w,A,B,P){let Q;function D(){if(Q!==void 0)return Q;if(A.has("EXT_texture_filter_anisotropic")===!0){let d=A.get("EXT_texture_filter_anisotropic");Q=w.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else Q=0;return Q}function g(d){return!(d!==eP&&P.convert(d)!==w.getParameter(w.IMPLEMENTATION_COLOR_READ_FORMAT))}function E(d){let p=d===_w&&(A.has("EXT_color_buffer_half_float")||A.has("EXT_color_buffer_float"));return!(d!==JP&&P.convert(d)!==w.getParameter(w.IMPLEMENTATION_COLOR_READ_TYPE)&&d!==rP&&!p)}function e(d){if(d==="highp"){if(w.getShaderPrecisionFormat(w.VERTEX_SHADER,w.HIGH_FLOAT).precision>0&&w.getShaderPrecisionFormat(w.FRAGMENT_SHADER,w.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&w.getShaderPrecisionFormat(w.VERTEX_SHADER,w.MEDIUM_FLOAT).precision>0&&w.getShaderPrecisionFormat(w.FRAGMENT_SHADER,w.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let C=B.precision!==void 0?B.precision:"highp",t=e(C);t!==C&&(console.warn("THREE.WebGLRenderer:",C,"not supported, using",t,"instead."),C=t);let o=B.logarithmicDepthBuffer===!0,s=B.reversedDepthBuffer===!0&&A.has("EXT_clip_control"),n=w.getParameter(w.MAX_TEXTURE_IMAGE_UNITS),i=w.getParameter(w.MAX_VERTEX_TEXTURE_IMAGE_UNITS),I=w.getParameter(w.MAX_TEXTURE_SIZE),h=w.getParameter(w.MAX_CUBE_MAP_TEXTURE_SIZE),c=w.getParameter(w.MAX_VERTEX_ATTRIBS),r=w.getParameter(w.MAX_VERTEX_UNIFORM_VECTORS),F=w.getParameter(w.MAX_VARYING_VECTORS),M=w.getParameter(w.MAX_FRAGMENT_UNIFORM_VECTORS),j=i>0,U=w.getParameter(w.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:D,getMaxPrecision:e,textureFormatReadable:g,textureTypeReadable:E,precision:C,logarithmicDepthBuffer:o,reversedDepthBuffer:s,maxTextures:n,maxVertexTextures:i,maxTextureSize:I,maxCubemapSize:h,maxAttributes:c,maxVertexUniforms:r,maxVaryings:F,maxFragmentUniforms:M,vertexTextures:j,maxSamples:U}}function F0(w){let A=this,B=null,P=0,Q=!1,D=!1,g=new AQ,E=new PB,e={value:null,needsUpdate:!1};this.uniform=e,this.numPlanes=0,this.numIntersection=0,this.init=function(o,s){let n=o.length!==0||s||P!==0||Q;return Q=s,P=o.length,n},this.beginShadows=function(){D=!0,t(null)},this.endShadows=function(){D=!1},this.setGlobalState=function(o,s){B=t(o,s,0)},this.setState=function(o,s,n){let i=o.clippingPlanes,I=o.clipIntersection,h=o.clipShadows,c=w.get(o);if(!Q||i===null||i.length===0||D&&!h)D?t(null):C();else{let r=D?0:P,F=r*4,M=c.clippingState||null;e.value=M,M=t(i,s,F,n);for(let j=0;j!==F;++j)M[j]=B[j];c.clippingState=M,this.numIntersection=I?this.numPlanes:0,this.numPlanes+=r}};function C(){e.value!==B&&(e.value=B,e.needsUpdate=P>0),A.numPlanes=P,A.numIntersection=0}function t(o,s,n,i){let I=o!==null?o.length:0,h=null;if(I!==0){if(h=e.value,i!==!0||h===null){let c=n+I*4,r=s.matrixWorldInverse;E.getNormalMatrix(r),(h===null||h.length<c)&&(h=new Float32Array(c));for(let F=0,M=n;F!==I;++F,M+=4)g.copy(o[F]).applyMatrix4(r,E),g.normal.toArray(h,M),h[M+3]=g.constant}e.value=h,e.needsUpdate=!0}return A.numPlanes=I,A.numIntersection=0,h}}function M0(w){let A=new WeakMap;function B(g,E){return E===hg?g.mapping=MQ:E===Ig&&(g.mapping=NQ),g}function P(g){if(g&&g.isTexture){let E=g.mapping;if(E===hg||E===Ig)if(A.has(g)){let e=A.get(g).texture;return B(e,g.mapping)}else{let e=g.image;if(e&&e.height>0){let C=new EE(e.height);return C.fromEquirectangularTexture(w,g),A.set(g,C),g.addEventListener("dispose",Q),B(C.texture,g.mapping)}else return null}}return g}function Q(g){let E=g.target;E.removeEventListener("dispose",Q);let e=A.get(E);e!==void 0&&(A.delete(E),e.dispose())}function D(){A=new WeakMap}return{get:P,dispose:D}}var Ug=4,lc=[.125,.215,.35,.446,.526,.582],DD=20,mn=new Xw,jc=new YA,bn=null,Kn=0,Jn=0,Xn=!1,wD=(1+Math.sqrt(5))/2,Tg=1/wD,Rc=[new Y(-wD,Tg,0),new Y(wD,Tg,0),new Y(-Tg,0,wD),new Y(Tg,0,wD),new Y(0,wD,-Tg),new Y(0,wD,Tg),new Y(-1,1,-1),new Y(1,1,-1),new Y(-1,1,1),new Y(1,1,1)],a0=new Y,eC=class{constructor(A){this._renderer=A,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(A,B=0,P=.1,Q=100,D={}){let{size:g=256,position:E=a0}=D;bn=this._renderer.getRenderTarget(),Kn=this._renderer.getActiveCubeFace(),Jn=this._renderer.getActiveMipmapLevel(),Xn=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(g);let e=this._allocateTargets();return e.depthBuffer=!0,this._sceneToCubeUV(A,P,Q,e,E),B>0&&this._blur(e,0,0,B),this._applyPMREM(e),this._cleanup(e),e}fromEquirectangular(A,B=null){return this._fromTexture(A,B)}fromCubemap(A,B=null){return this._fromTexture(A,B)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=zc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=xc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(A){this._lodMax=Math.floor(Math.log2(A)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let A=0;A<this._lodPlanes.length;A++)this._lodPlanes[A].dispose()}_cleanup(A){this._renderer.setRenderTarget(bn,Kn,Jn),this._renderer.xr.enabled=Xn,A.scissorTest=!1,po(A,0,0,A.width,A.height)}_fromTexture(A,B){A.mapping===MQ||A.mapping===NQ?this._setSize(A.image.length===0?16:A.image[0].width||A.image[0].image.width):this._setSize(A.image.width/4),bn=this._renderer.getRenderTarget(),Kn=this._renderer.getActiveCubeFace(),Jn=this._renderer.getActiveMipmapLevel(),Xn=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let P=B||this._allocateTargets();return this._textureToCubeUV(A,P),this._applyPMREM(P),this._cleanup(P),P}_allocateTargets(){let A=3*Math.max(this._cubeSize,112),B=4*this._cubeSize,P={magFilter:OB,minFilter:OB,generateMipmaps:!1,type:_w,format:eP,colorSpace:ww,depthBuffer:!1},Q=uc(A,B,P);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==A||this._pingPongRenderTarget.height!==B){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=uc(A,B,P);let{_lodMax:D}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=f0(D)),this._blurMaterial=H0(D,A,B)}return Q}_compileMaterial(A){let B=new zB(this._lodPlanes[0],A);this._renderer.compile(B,mn)}_sceneToCubeUV(A,B,P,Q,D){let e=new SB(90,1,B,P),C=[1,-1,1,1,1,1],t=[1,1,1,-1,-1,-1],o=this._renderer,s=o.autoClear,n=o.toneMapping;o.getClearColor(jc),o.toneMapping=FQ,o.autoClear=!1,o.state.buffers.depth.getReversed()&&(o.setRenderTarget(Q),o.clearDepth(),o.setRenderTarget(null));let I=new wQ({name:"PMREM.Background",side:tP,depthWrite:!1,depthTest:!1}),h=new zB(new Dw,I),c=!1,r=A.background;r?r.isColor&&(I.color.copy(r),A.background=null,c=!0):(I.color.copy(jc),c=!0);for(let F=0;F<6;F++){let M=F%3;M===0?(e.up.set(0,C[F],0),e.position.set(D.x,D.y,D.z),e.lookAt(D.x+t[F],D.y,D.z)):M===1?(e.up.set(0,0,C[F]),e.position.set(D.x,D.y,D.z),e.lookAt(D.x,D.y+t[F],D.z)):(e.up.set(0,C[F],0),e.position.set(D.x,D.y,D.z),e.lookAt(D.x,D.y,D.z+t[F]));let j=this._cubeSize;po(Q,M*j,F>2?j:0,j,j),o.setRenderTarget(Q),c&&o.render(h,e),o.render(A,e)}h.geometry.dispose(),h.material.dispose(),o.toneMapping=n,o.autoClear=s,A.background=r}_textureToCubeUV(A,B){let P=this._renderer,Q=A.mapping===MQ||A.mapping===NQ;Q?(this._cubemapMaterial===null&&(this._cubemapMaterial=zc()),this._cubemapMaterial.uniforms.flipEnvMap.value=A.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=xc());let D=Q?this._cubemapMaterial:this._equirectMaterial,g=new zB(this._lodPlanes[0],D),E=D.uniforms;E.envMap.value=A;let e=this._cubeSize;po(B,0,0,3*e,2*e),P.setRenderTarget(B),P.render(g,mn)}_applyPMREM(A){let B=this._renderer,P=B.autoClear;B.autoClear=!1;let Q=this._lodPlanes.length;for(let D=1;D<Q;D++){let g=Math.sqrt(this._sigmas[D]*this._sigmas[D]-this._sigmas[D-1]*this._sigmas[D-1]),E=Rc[(Q-D-1)%Rc.length];this._blur(A,D-1,D,g,E)}B.autoClear=P}_blur(A,B,P,Q,D){let g=this._pingPongRenderTarget;this._halfBlur(A,g,B,P,Q,"latitudinal",D),this._halfBlur(g,A,P,P,Q,"longitudinal",D)}_halfBlur(A,B,P,Q,D,g,E){let e=this._renderer,C=this._blurMaterial;g!=="latitudinal"&&g!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let t=3,o=new zB(this._lodPlanes[Q],C),s=C.uniforms,n=this._sizeLods[P]-1,i=isFinite(D)?Math.PI/(2*n):2*Math.PI/(2*DD-1),I=D/i,h=isFinite(D)?1+Math.floor(t*I):DD;h>DD&&console.warn(`sigmaRadians, ${D}, is too large and will clip, as it requested ${h} samples when the maximum is set to ${DD}`);let c=[],r=0;for(let d=0;d<DD;++d){let p=d/I,f=Math.exp(-p*p/2);c.push(f),d===0?r+=f:d<h&&(r+=2*f)}for(let d=0;d<c.length;d++)c[d]=c[d]/r;s.envMap.value=A.texture,s.samples.value=h,s.weights.value=c,s.latitudinal.value=g==="latitudinal",E&&(s.poleAxis.value=E);let{_lodMax:F}=this;s.dTheta.value=i,s.mipInt.value=F-P;let M=this._sizeLods[Q],j=3*M*(Q>F-Ug?Q-F+Ug:0),U=4*(this._cubeSize-M);po(B,j,U,3*M,2*M),e.setRenderTarget(B),e.render(o,mn)}};function f0(w){let A=[],B=[],P=[],Q=w,D=w-Ug+1+lc.length;for(let g=0;g<D;g++){let E=Math.pow(2,Q);B.push(E);let e=1/E;g>w-Ug?e=lc[g-w+Ug-1]:g===0&&(e=0),P.push(e);let C=1/(E-2),t=-C,o=1+C,s=[t,t,o,t,o,o,t,t,o,o,t,o],n=6,i=6,I=3,h=2,c=1,r=new Float32Array(I*i*n),F=new Float32Array(h*i*n),M=new Float32Array(c*i*n);for(let U=0;U<n;U++){let d=U%3*2/3-1,p=U>2?0:-1,f=[d,p,0,d+2/3,p,0,d+2/3,p+1,0,d,p,0,d+2/3,p+1,0,d,p+1,0];r.set(f,I*i*U),F.set(s,h*i*U);let a=[U,U,U,U,U,U];M.set(a,c*i*U)}let j=new QB;j.setAttribute("position",new hB(r,I)),j.setAttribute("uv",new hB(F,h)),j.setAttribute("faceIndex",new hB(M,c)),A.push(j),Q>Ug&&Q--}return{lodPlanes:A,sizeLods:B,sigmas:P}}function uc(w,A,B){let P=new pP(w,A,B);return P.texture.mapping=Vw,P.texture.name="PMREM.cubeUv",P.scissorTest=!0,P}function po(w,A,B,P,Q){w.viewport.set(A,B,P,Q),w.scissor.set(A,B,P,Q)}function H0(w,A,B){let P=new Float32Array(DD),Q=new Y(0,1,0);return new CP({name:"SphericalGaussianBlur",defines:{n:DD,CUBEUV_TEXEL_WIDTH:1/A,CUBEUV_TEXEL_HEIGHT:1/B,CUBEUV_MAX_MIP:`${w}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:P},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:Q}},vertexShader:Di(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:rQ,depthTest:!1,depthWrite:!1})}function xc(){return new CP({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Di(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:rQ,depthTest:!1,depthWrite:!1})}function zc(){return new CP({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Di(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:rQ,depthTest:!1,depthWrite:!1})}function Di(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function T0(w){let A=new WeakMap,B=null;function P(E){if(E&&E.isTexture){let e=E.mapping,C=e===hg||e===Ig,t=e===MQ||e===NQ;if(C||t){let o=A.get(E),s=o!==void 0?o.texture.pmremVersion:0;if(E.isRenderTargetTexture&&E.pmremVersion!==s)return B===null&&(B=new eC(w)),o=C?B.fromEquirectangular(E,o):B.fromCubemap(E,o),o.texture.pmremVersion=E.pmremVersion,A.set(E,o),o.texture;if(o!==void 0)return o.texture;{let n=E.image;return C&&n&&n.height>0||t&&n&&Q(n)?(B===null&&(B=new eC(w)),o=C?B.fromEquirectangular(E):B.fromCubemap(E),o.texture.pmremVersion=E.pmremVersion,A.set(E,o),E.addEventListener("dispose",D),o.texture):null}}}return E}function Q(E){let e=0,C=6;for(let t=0;t<C;t++)E[t]!==void 0&&e++;return e===C}function D(E){let e=E.target;e.removeEventListener("dispose",D);let C=A.get(e);C!==void 0&&(A.delete(e),C.dispose())}function g(){A=new WeakMap,B!==null&&(B.dispose(),B=null)}return{get:P,dispose:g}}function U0(w){let A={};function B(P){if(A[P]!==void 0)return A[P];let Q;switch(P){case"WEBGL_depth_texture":Q=w.getExtension("WEBGL_depth_texture")||w.getExtension("MOZ_WEBGL_depth_texture")||w.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":Q=w.getExtension("EXT_texture_filter_anisotropic")||w.getExtension("MOZ_EXT_texture_filter_anisotropic")||w.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":Q=w.getExtension("WEBGL_compressed_texture_s3tc")||w.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||w.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":Q=w.getExtension("WEBGL_compressed_texture_pvrtc")||w.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:Q=w.getExtension(P)}return A[P]=Q,Q}return{has:function(P){return B(P)!==null},init:function(){B("EXT_color_buffer_float"),B("WEBGL_clip_cull_distance"),B("OES_texture_float_linear"),B("EXT_color_buffer_half_float"),B("WEBGL_multisampled_render_to_texture"),B("WEBGL_render_shared_exponent")},get:function(P){let Q=B(P);return Q===null&&yD("THREE.WebGLRenderer: "+P+" extension not supported."),Q}}}function l0(w,A,B,P){let Q={},D=new WeakMap;function g(o){let s=o.target;s.index!==null&&A.remove(s.index);for(let i in s.attributes)A.remove(s.attributes[i]);s.removeEventListener("dispose",g),delete Q[s.id];let n=D.get(s);n&&(A.remove(n),D.delete(s)),P.releaseStatesOfGeometry(s),s.isInstancedBufferGeometry===!0&&delete s._maxInstanceCount,B.memory.geometries--}function E(o,s){return Q[s.id]===!0||(s.addEventListener("dispose",g),Q[s.id]=!0,B.memory.geometries++),s}function e(o){let s=o.attributes;for(let n in s)A.update(s[n],w.ARRAY_BUFFER)}function C(o){let s=[],n=o.index,i=o.attributes.position,I=0;if(n!==null){let r=n.array;I=n.version;for(let F=0,M=r.length;F<M;F+=3){let j=r[F+0],U=r[F+1],d=r[F+2];s.push(j,U,U,d,d,j)}}else if(i!==void 0){let r=i.array;I=i.version;for(let F=0,M=r.length/3-1;F<M;F+=3){let j=F+0,U=F+1,d=F+2;s.push(j,U,U,d,d,j)}}else return;let h=new(vn(s)?bD:mD)(s,1);h.version=I;let c=D.get(o);c&&A.remove(c),D.set(o,h)}function t(o){let s=D.get(o);if(s){let n=o.index;n!==null&&s.version<n.version&&C(o)}else C(o);return D.get(o)}return{get:E,update:e,getWireframeAttribute:t}}function j0(w,A,B){let P;function Q(s){P=s}let D,g;function E(s){D=s.type,g=s.bytesPerElement}function e(s,n){w.drawElements(P,n,D,s*g),B.update(n,P,1)}function C(s,n,i){i!==0&&(w.drawElementsInstanced(P,n,D,s*g,i),B.update(n,P,i))}function t(s,n,i){if(i===0)return;A.get("WEBGL_multi_draw").multiDrawElementsWEBGL(P,n,0,D,s,0,i);let h=0;for(let c=0;c<i;c++)h+=n[c];B.update(h,P,1)}function o(s,n,i,I){if(i===0)return;let h=A.get("WEBGL_multi_draw");if(h===null)for(let c=0;c<s.length;c++)C(s[c]/g,n[c],I[c]);else{h.multiDrawElementsInstancedWEBGL(P,n,0,D,s,0,I,0,i);let c=0;for(let r=0;r<i;r++)c+=n[r]*I[r];B.update(c,P,1)}}this.setMode=Q,this.setIndex=E,this.render=e,this.renderInstances=C,this.renderMultiDraw=t,this.renderMultiDrawInstances=o}function R0(w){let A={geometries:0,textures:0},B={frame:0,calls:0,triangles:0,points:0,lines:0};function P(D,g,E){switch(B.calls++,g){case w.TRIANGLES:B.triangles+=E*(D/3);break;case w.LINES:B.lines+=E*(D/2);break;case w.LINE_STRIP:B.lines+=E*(D-1);break;case w.LINE_LOOP:B.lines+=E*D;break;case w.POINTS:B.points+=E*D;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",g);break}}function Q(){B.calls=0,B.triangles=0,B.points=0,B.lines=0}return{memory:A,render:B,programs:null,autoReset:!0,reset:Q,update:P}}function u0(w,A,B){let P=new WeakMap,Q=new nB;function D(g,E,e){let C=g.morphTargetInfluences,t=E.morphAttributes.position||E.morphAttributes.normal||E.morphAttributes.color,o=t!==void 0?t.length:0,s=P.get(E);if(s===void 0||s.count!==o){let f=function(){d.dispose(),P.delete(E),E.removeEventListener("dispose",f)};s!==void 0&&s.texture.dispose();let n=E.morphAttributes.position!==void 0,i=E.morphAttributes.normal!==void 0,I=E.morphAttributes.color!==void 0,h=E.morphAttributes.position||[],c=E.morphAttributes.normal||[],r=E.morphAttributes.color||[],F=0;n===!0&&(F=1),i===!0&&(F=2),I===!0&&(F=3);let M=E.attributes.position.count*F,j=1;M>A.maxTextureSize&&(j=Math.ceil(M/A.maxTextureSize),M=A.maxTextureSize);let U=new Float32Array(M*j*4*o),d=new Gw(U,M,j,o);d.type=rP,d.needsUpdate=!0;let p=F*4;for(let a=0;a<o;a++){let k=h[a],O=c[a],V=r[a],Z=M*j*4*a;for(let PA=0;PA<k.count;PA++){let T=PA*p;n===!0&&(Q.fromBufferAttribute(k,PA),U[Z+T+0]=Q.x,U[Z+T+1]=Q.y,U[Z+T+2]=Q.z,U[Z+T+3]=0),i===!0&&(Q.fromBufferAttribute(O,PA),U[Z+T+4]=Q.x,U[Z+T+5]=Q.y,U[Z+T+6]=Q.z,U[Z+T+7]=0),I===!0&&(Q.fromBufferAttribute(V,PA),U[Z+T+8]=Q.x,U[Z+T+9]=Q.y,U[Z+T+10]=Q.z,U[Z+T+11]=V.itemSize===4?Q.w:1)}}s={count:o,texture:d,size:new HA(M,j)},P.set(E,s),E.addEventListener("dispose",f)}if(g.isInstancedMesh===!0&&g.morphTexture!==null)e.getUniforms().setValue(w,"morphTexture",g.morphTexture,B);else{let n=0;for(let I=0;I<C.length;I++)n+=C[I];let i=E.morphTargetsRelative?1:1-n;e.getUniforms().setValue(w,"morphTargetBaseInfluence",i),e.getUniforms().setValue(w,"morphTargetInfluences",C)}e.getUniforms().setValue(w,"morphTargetsTexture",s.texture,B),e.getUniforms().setValue(w,"morphTargetsTextureSize",s.size)}return{update:D}}function x0(w,A,B,P){let Q=new WeakMap;function D(e){let C=P.render.frame,t=e.geometry,o=A.get(e,t);if(Q.get(o)!==C&&(A.update(o),Q.set(o,C)),e.isInstancedMesh&&(e.hasEventListener("dispose",E)===!1&&e.addEventListener("dispose",E),Q.get(e)!==C&&(B.update(e.instanceMatrix,w.ARRAY_BUFFER),e.instanceColor!==null&&B.update(e.instanceColor,w.ARRAY_BUFFER),Q.set(e,C))),e.isSkinnedMesh){let s=e.skeleton;Q.get(s)!==C&&(s.update(),Q.set(s,C))}return o}function g(){Q=new WeakMap}function E(e){let C=e.target;C.removeEventListener("dispose",E),B.remove(C.instanceMatrix),C.instanceColor!==null&&B.remove(C.instanceColor)}return{update:D,dispose:g}}var Zc=new xB,kc=new VD(1,1),qc=new Gw,_c=new Nw,$c=new gw,dc=[],pc=[],vc=new Float32Array(16),Yc=new Float32Array(9),Gc=new Float32Array(4);function jg(w,A,B){let P=w[0];if(P<=0||P>0)return w;let Q=A*B,D=dc[Q];if(D===void 0&&(D=new Float32Array(Q),dc[Q]=D),A!==0){P.toArray(D,0);for(let g=1,E=0;g!==A;++g)E+=B,w[g].toArray(D,E)}return D}function bB(w,A){if(w.length!==A.length)return!1;for(let B=0,P=w.length;B<P;B++)if(w[B]!==A[B])return!1;return!0}function KB(w,A){for(let B=0,P=A.length;B<P;B++)w[B]=A[B]}function Yo(w,A){let B=pc[A];B===void 0&&(B=new Int32Array(A),pc[A]=B);for(let P=0;P!==A;++P)B[P]=w.allocateTextureUnit();return B}function z0(w,A){let B=this.cache;B[0]!==A&&(w.uniform1f(this.addr,A),B[0]=A)}function k0(w,A){let B=this.cache;if(A.x!==void 0)(B[0]!==A.x||B[1]!==A.y)&&(w.uniform2f(this.addr,A.x,A.y),B[0]=A.x,B[1]=A.y);else{if(bB(B,A))return;w.uniform2fv(this.addr,A),KB(B,A)}}function d0(w,A){let B=this.cache;if(A.x!==void 0)(B[0]!==A.x||B[1]!==A.y||B[2]!==A.z)&&(w.uniform3f(this.addr,A.x,A.y,A.z),B[0]=A.x,B[1]=A.y,B[2]=A.z);else if(A.r!==void 0)(B[0]!==A.r||B[1]!==A.g||B[2]!==A.b)&&(w.uniform3f(this.addr,A.r,A.g,A.b),B[0]=A.r,B[1]=A.g,B[2]=A.b);else{if(bB(B,A))return;w.uniform3fv(this.addr,A),KB(B,A)}}function p0(w,A){let B=this.cache;if(A.x!==void 0)(B[0]!==A.x||B[1]!==A.y||B[2]!==A.z||B[3]!==A.w)&&(w.uniform4f(this.addr,A.x,A.y,A.z,A.w),B[0]=A.x,B[1]=A.y,B[2]=A.z,B[3]=A.w);else{if(bB(B,A))return;w.uniform4fv(this.addr,A),KB(B,A)}}function v0(w,A){let B=this.cache,P=A.elements;if(P===void 0){if(bB(B,A))return;w.uniformMatrix2fv(this.addr,!1,A),KB(B,A)}else{if(bB(B,P))return;Gc.set(P),w.uniformMatrix2fv(this.addr,!1,Gc),KB(B,P)}}function Y0(w,A){let B=this.cache,P=A.elements;if(P===void 0){if(bB(B,A))return;w.uniformMatrix3fv(this.addr,!1,A),KB(B,A)}else{if(bB(B,P))return;Yc.set(P),w.uniformMatrix3fv(this.addr,!1,Yc),KB(B,P)}}function G0(w,A){let B=this.cache,P=A.elements;if(P===void 0){if(bB(B,A))return;w.uniformMatrix4fv(this.addr,!1,A),KB(B,A)}else{if(bB(B,P))return;vc.set(P),w.uniformMatrix4fv(this.addr,!1,vc),KB(B,P)}}function N0(w,A){let B=this.cache;B[0]!==A&&(w.uniform1i(this.addr,A),B[0]=A)}function S0(w,A){let B=this.cache;if(A.x!==void 0)(B[0]!==A.x||B[1]!==A.y)&&(w.uniform2i(this.addr,A.x,A.y),B[0]=A.x,B[1]=A.y);else{if(bB(B,A))return;w.uniform2iv(this.addr,A),KB(B,A)}}function O0(w,A){let B=this.cache;if(A.x!==void 0)(B[0]!==A.x||B[1]!==A.y||B[2]!==A.z)&&(w.uniform3i(this.addr,A.x,A.y,A.z),B[0]=A.x,B[1]=A.y,B[2]=A.z);else{if(bB(B,A))return;w.uniform3iv(this.addr,A),KB(B,A)}}function L0(w,A){let B=this.cache;if(A.x!==void 0)(B[0]!==A.x||B[1]!==A.y||B[2]!==A.z||B[3]!==A.w)&&(w.uniform4i(this.addr,A.x,A.y,A.z,A.w),B[0]=A.x,B[1]=A.y,B[2]=A.z,B[3]=A.w);else{if(bB(B,A))return;w.uniform4iv(this.addr,A),KB(B,A)}}function y0(w,A){let B=this.cache;B[0]!==A&&(w.uniform1ui(this.addr,A),B[0]=A)}function W0(w,A){let B=this.cache;if(A.x!==void 0)(B[0]!==A.x||B[1]!==A.y)&&(w.uniform2ui(this.addr,A.x,A.y),B[0]=A.x,B[1]=A.y);else{if(bB(B,A))return;w.uniform2uiv(this.addr,A),KB(B,A)}}function m0(w,A){let B=this.cache;if(A.x!==void 0)(B[0]!==A.x||B[1]!==A.y||B[2]!==A.z)&&(w.uniform3ui(this.addr,A.x,A.y,A.z),B[0]=A.x,B[1]=A.y,B[2]=A.z);else{if(bB(B,A))return;w.uniform3uiv(this.addr,A),KB(B,A)}}function b0(w,A){let B=this.cache;if(A.x!==void 0)(B[0]!==A.x||B[1]!==A.y||B[2]!==A.z||B[3]!==A.w)&&(w.uniform4ui(this.addr,A.x,A.y,A.z,A.w),B[0]=A.x,B[1]=A.y,B[2]=A.z,B[3]=A.w);else{if(bB(B,A))return;w.uniform4uiv(this.addr,A),KB(B,A)}}function K0(w,A,B){let P=this.cache,Q=B.allocateTextureUnit();P[0]!==Q&&(w.uniform1i(this.addr,Q),P[0]=Q);let D;this.type===w.SAMPLER_2D_SHADOW?(kc.compareFunction=uo,D=kc):D=Zc,B.setTexture2D(A||D,Q)}function J0(w,A,B){let P=this.cache,Q=B.allocateTextureUnit();P[0]!==Q&&(w.uniform1i(this.addr,Q),P[0]=Q),B.setTexture3D(A||_c,Q)}function X0(w,A,B){let P=this.cache,Q=B.allocateTextureUnit();P[0]!==Q&&(w.uniform1i(this.addr,Q),P[0]=Q),B.setTextureCube(A||$c,Q)}function V0(w,A,B){let P=this.cache,Q=B.allocateTextureUnit();P[0]!==Q&&(w.uniform1i(this.addr,Q),P[0]=Q),B.setTexture2DArray(A||qc,Q)}function Z0(w){switch(w){case 5126:return z0;case 35664:return k0;case 35665:return d0;case 35666:return p0;case 35674:return v0;case 35675:return Y0;case 35676:return G0;case 5124:case 35670:return N0;case 35667:case 35671:return S0;case 35668:case 35672:return O0;case 35669:case 35673:return L0;case 5125:return y0;case 36294:return W0;case 36295:return m0;case 36296:return b0;case 35678:case 36198:case 36298:case 36306:case 35682:return K0;case 35679:case 36299:case 36307:return J0;case 35680:case 36300:case 36308:case 36293:return X0;case 36289:case 36303:case 36311:case 36292:return V0}}function q0(w,A){w.uniform1fv(this.addr,A)}function _0(w,A){let B=jg(A,this.size,2);w.uniform2fv(this.addr,B)}function $0(w,A){let B=jg(A,this.size,3);w.uniform3fv(this.addr,B)}function Af(w,A){let B=jg(A,this.size,4);w.uniform4fv(this.addr,B)}function Bf(w,A){let B=jg(A,this.size,4);w.uniformMatrix2fv(this.addr,!1,B)}function Pf(w,A){let B=jg(A,this.size,9);w.uniformMatrix3fv(this.addr,!1,B)}function Qf(w,A){let B=jg(A,this.size,16);w.uniformMatrix4fv(this.addr,!1,B)}function wf(w,A){w.uniform1iv(this.addr,A)}function Df(w,A){w.uniform2iv(this.addr,A)}function gf(w,A){w.uniform3iv(this.addr,A)}function Ef(w,A){w.uniform4iv(this.addr,A)}function ef(w,A){w.uniform1uiv(this.addr,A)}function Cf(w,A){w.uniform2uiv(this.addr,A)}function tf(w,A){w.uniform3uiv(this.addr,A)}function of(w,A){w.uniform4uiv(this.addr,A)}function sf(w,A,B){let P=this.cache,Q=A.length,D=Yo(B,Q);bB(P,D)||(w.uniform1iv(this.addr,D),KB(P,D));for(let g=0;g!==Q;++g)B.setTexture2D(A[g]||Zc,D[g])}function nf(w,A,B){let P=this.cache,Q=A.length,D=Yo(B,Q);bB(P,D)||(w.uniform1iv(this.addr,D),KB(P,D));for(let g=0;g!==Q;++g)B.setTexture3D(A[g]||_c,D[g])}function cf(w,A,B){let P=this.cache,Q=A.length,D=Yo(B,Q);bB(P,D)||(w.uniform1iv(this.addr,D),KB(P,D));for(let g=0;g!==Q;++g)B.setTextureCube(A[g]||$c,D[g])}function hf(w,A,B){let P=this.cache,Q=A.length,D=Yo(B,Q);bB(P,D)||(w.uniform1iv(this.addr,D),KB(P,D));for(let g=0;g!==Q;++g)B.setTexture2DArray(A[g]||qc,D[g])}function If(w){switch(w){case 5126:return q0;case 35664:return _0;case 35665:return $0;case 35666:return Af;case 35674:return Bf;case 35675:return Pf;case 35676:return Qf;case 5124:case 35670:return wf;case 35667:case 35671:return Df;case 35668:case 35672:return gf;case 35669:case 35673:return Ef;case 5125:return ef;case 36294:return Cf;case 36295:return tf;case 36296:return of;case 35678:case 36198:case 36298:case 36306:case 35682:return sf;case 35679:case 36299:case 36307:return nf;case 35680:case 36300:case 36308:case 36293:return cf;case 36289:case 36303:case 36311:case 36292:return hf}}var Zn=class{constructor(A,B,P){this.id=A,this.addr=P,this.cache=[],this.type=B.type,this.setValue=Z0(B.type)}},qn=class{constructor(A,B,P){this.id=A,this.addr=P,this.cache=[],this.type=B.type,this.size=B.size,this.setValue=If(B.type)}},_n=class{constructor(A){this.id=A,this.seq=[],this.map={}}setValue(A,B,P){let Q=this.seq;for(let D=0,g=Q.length;D!==g;++D){let E=Q[D];E.setValue(A,B[E.id],P)}}},Vn=/(\w+)(\])?(\[|\.)?/g;function Nc(w,A){w.seq.push(A),w.map[A.id]=A}function rf(w,A,B){let P=w.name,Q=P.length;for(Vn.lastIndex=0;;){let D=Vn.exec(P),g=Vn.lastIndex,E=D[1],e=D[2]==="]",C=D[3];if(e&&(E=E|0),C===void 0||C==="["&&g+2===Q){Nc(B,C===void 0?new Zn(E,w,A):new qn(E,w,A));break}else{let o=B.map[E];o===void 0&&(o=new _n(E),Nc(B,o)),B=o}}}var lg=class{constructor(A,B){this.seq=[],this.map={};let P=A.getProgramParameter(B,A.ACTIVE_UNIFORMS);for(let Q=0;Q<P;++Q){let D=A.getActiveUniform(B,Q),g=A.getUniformLocation(B,D.name);rf(D,g,this)}}setValue(A,B,P,Q){let D=this.map[B];D!==void 0&&D.setValue(A,P,Q)}setOptional(A,B,P){let Q=B[P];Q!==void 0&&this.setValue(A,P,Q)}static upload(A,B,P,Q){for(let D=0,g=B.length;D!==g;++D){let E=B[D],e=P[E.id];e.needsUpdate!==!1&&E.setValue(A,e.value,Q)}}static seqWithValue(A,B){let P=[];for(let Q=0,D=A.length;Q!==D;++Q){let g=A[Q];g.id in B&&P.push(g)}return P}};function Sc(w,A,B){let P=w.createShader(A);return w.shaderSource(P,B),w.compileShader(P),P}var Ff=37297,Mf=0;function af(w,A){let B=w.split(`
`),P=[],Q=Math.max(A-6,0),D=Math.min(A+6,B.length);for(let g=Q;g<D;g++){let E=g+1;P.push(`${E===A?">":" "} ${E}: ${B[g]}`)}return P.join(`
`)}var Oc=new PB;function ff(w){oB._getMatrix(Oc,oB.workingColorSpace,w);let A=`mat3( ${Oc.elements.map(B=>B.toFixed(4))} )`;switch(oB.getTransfer(w)){case SD:return[A,"LinearTransferOETF"];case rB:return[A,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",w),[A,"LinearTransferOETF"]}}function Lc(w,A,B){let P=w.getShaderParameter(A,w.COMPILE_STATUS),D=(w.getShaderInfoLog(A)||"").trim();if(P&&D==="")return"";let g=/ERROR: 0:(\d+)/.exec(D);if(g){let E=parseInt(g[1]);return B.toUpperCase()+`

`+D+`

`+af(w.getShaderSource(A),E)}else return D}function Hf(w,A){let B=ff(A);return[`vec4 ${w}( vec4 value ) {`,`	return ${B[1]}( vec4( value.rgb * ${B[0]}, value.a ) );`,"}"].join(`
`)}function Tf(w,A){let B;switch(A){case sn:B="Linear";break;case nn:B="Reinhard";break;case cn:B="Cineon";break;case hn:B="ACESFilmic";break;case rn:B="AgX";break;case Fn:B="Neutral";break;case In:B="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",A),B="Linear"}return"vec3 "+w+"( vec3 color ) { return "+B+"ToneMapping( color ); }"}var vo=new Y;function Uf(){oB.getLuminanceCoefficients(vo);let w=vo.x.toFixed(4),A=vo.y.toFixed(4),B=vo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${w}, ${A}, ${B} );`,"	return dot( weights, rgb );","}"].join(`
`)}function lf(w){return[w.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",w.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(EC).join(`
`)}function jf(w){let A=[];for(let B in w){let P=w[B];P!==!1&&A.push("#define "+B+" "+P)}return A.join(`
`)}function Rf(w,A){let B={},P=w.getProgramParameter(A,w.ACTIVE_ATTRIBUTES);for(let Q=0;Q<P;Q++){let D=w.getActiveAttrib(A,Q),g=D.name,E=1;D.type===w.FLOAT_MAT2&&(E=2),D.type===w.FLOAT_MAT3&&(E=3),D.type===w.FLOAT_MAT4&&(E=4),B[g]={type:D.type,location:w.getAttribLocation(A,g),locationSize:E}}return B}function EC(w){return w!==""}function yc(w,A){let B=A.numSpotLightShadows+A.numSpotLightMaps-A.numSpotLightShadowsWithMaps;return w.replace(/NUM_DIR_LIGHTS/g,A.numDirLights).replace(/NUM_SPOT_LIGHTS/g,A.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,A.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,B).replace(/NUM_RECT_AREA_LIGHTS/g,A.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,A.numPointLights).replace(/NUM_HEMI_LIGHTS/g,A.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,A.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,A.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,A.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,A.numPointLightShadows)}function Wc(w,A){return w.replace(/NUM_CLIPPING_PLANES/g,A.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,A.numClippingPlanes-A.numClipIntersection)}var uf=/^[ \t]*#include +<([\w\d./]+)>/gm;function $n(w){return w.replace(uf,zf)}var xf=new Map;function zf(w,A){let B=EB[A];if(B===void 0){let P=xf.get(A);if(P!==void 0)B=EB[P],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',A,P);else throw new Error("Can not resolve #include <"+A+">")}return $n(B)}var kf=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function mc(w){return w.replace(kf,df)}function df(w,A,B,P){let Q="";for(let D=parseInt(A);D<parseInt(B);D++)Q+=P.replace(/\[\s*i\s*\]/g,"[ "+D+" ]").replace(/UNROLLED_LOOP_INDEX/g,D);return Q}function bc(w){let A=`precision ${w.precision} float;
	precision ${w.precision} int;
	precision ${w.precision} sampler2D;
	precision ${w.precision} samplerCube;
	precision ${w.precision} sampler3D;
	precision ${w.precision} sampler2DArray;
	precision ${w.precision} sampler2DShadow;
	precision ${w.precision} samplerCubeShadow;
	precision ${w.precision} sampler2DArrayShadow;
	precision ${w.precision} isampler2D;
	precision ${w.precision} isampler3D;
	precision ${w.precision} isamplerCube;
	precision ${w.precision} isampler2DArray;
	precision ${w.precision} usampler2D;
	precision ${w.precision} usampler3D;
	precision ${w.precision} usamplerCube;
	precision ${w.precision} usampler2DArray;
	`;return w.precision==="highp"?A+=`
#define HIGH_PRECISION`:w.precision==="mediump"?A+=`
#define MEDIUM_PRECISION`:w.precision==="lowp"&&(A+=`
#define LOW_PRECISION`),A}function pf(w){let A="SHADOWMAP_TYPE_BASIC";return w.shadowMapType===ho?A="SHADOWMAP_TYPE_PCF":w.shadowMapType===bs?A="SHADOWMAP_TYPE_PCF_SOFT":w.shadowMapType===EQ&&(A="SHADOWMAP_TYPE_VSM"),A}function vf(w){let A="ENVMAP_TYPE_CUBE";if(w.envMap)switch(w.envMapMode){case MQ:case NQ:A="ENVMAP_TYPE_CUBE";break;case Vw:A="ENVMAP_TYPE_CUBE_UV";break}return A}function Yf(w){let A="ENVMAP_MODE_REFLECTION";return w.envMap&&w.envMapMode===NQ&&(A="ENVMAP_MODE_REFRACTION"),A}function Gf(w){let A="ENVMAP_BLENDING_NONE";if(w.envMap)switch(w.combine){case cg:A="ENVMAP_BLENDING_MULTIPLY";break;case tn:A="ENVMAP_BLENDING_MIX";break;case on:A="ENVMAP_BLENDING_ADD";break}return A}function Nf(w){let A=w.envMapCubeUVHeight;if(A===null)return null;let B=Math.log2(A)-2,P=1/A;return{texelWidth:1/(3*Math.max(Math.pow(2,B),112)),texelHeight:P,maxMip:B}}function Sf(w,A,B,P){let Q=w.getContext(),D=B.defines,g=B.vertexShader,E=B.fragmentShader,e=pf(B),C=vf(B),t=Yf(B),o=Gf(B),s=Nf(B),n=lf(B),i=jf(D),I=Q.createProgram(),h,c,r=B.glslVersion?"#version "+B.glslVersion+`
`:"";B.isRawShaderMaterial?(h=["#define SHADER_TYPE "+B.shaderType,"#define SHADER_NAME "+B.shaderName,i].filter(EC).join(`
`),h.length>0&&(h+=`
`),c=["#define SHADER_TYPE "+B.shaderType,"#define SHADER_NAME "+B.shaderName,i].filter(EC).join(`
`),c.length>0&&(c+=`
`)):(h=[bc(B),"#define SHADER_TYPE "+B.shaderType,"#define SHADER_NAME "+B.shaderName,i,B.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",B.batching?"#define USE_BATCHING":"",B.batchingColor?"#define USE_BATCHING_COLOR":"",B.instancing?"#define USE_INSTANCING":"",B.instancingColor?"#define USE_INSTANCING_COLOR":"",B.instancingMorph?"#define USE_INSTANCING_MORPH":"",B.useFog&&B.fog?"#define USE_FOG":"",B.useFog&&B.fogExp2?"#define FOG_EXP2":"",B.map?"#define USE_MAP":"",B.envMap?"#define USE_ENVMAP":"",B.envMap?"#define "+t:"",B.lightMap?"#define USE_LIGHTMAP":"",B.aoMap?"#define USE_AOMAP":"",B.bumpMap?"#define USE_BUMPMAP":"",B.normalMap?"#define USE_NORMALMAP":"",B.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",B.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",B.displacementMap?"#define USE_DISPLACEMENTMAP":"",B.emissiveMap?"#define USE_EMISSIVEMAP":"",B.anisotropy?"#define USE_ANISOTROPY":"",B.anisotropyMap?"#define USE_ANISOTROPYMAP":"",B.clearcoatMap?"#define USE_CLEARCOATMAP":"",B.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",B.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",B.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",B.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",B.specularMap?"#define USE_SPECULARMAP":"",B.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",B.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",B.roughnessMap?"#define USE_ROUGHNESSMAP":"",B.metalnessMap?"#define USE_METALNESSMAP":"",B.alphaMap?"#define USE_ALPHAMAP":"",B.alphaHash?"#define USE_ALPHAHASH":"",B.transmission?"#define USE_TRANSMISSION":"",B.transmissionMap?"#define USE_TRANSMISSIONMAP":"",B.thicknessMap?"#define USE_THICKNESSMAP":"",B.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",B.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",B.mapUv?"#define MAP_UV "+B.mapUv:"",B.alphaMapUv?"#define ALPHAMAP_UV "+B.alphaMapUv:"",B.lightMapUv?"#define LIGHTMAP_UV "+B.lightMapUv:"",B.aoMapUv?"#define AOMAP_UV "+B.aoMapUv:"",B.emissiveMapUv?"#define EMISSIVEMAP_UV "+B.emissiveMapUv:"",B.bumpMapUv?"#define BUMPMAP_UV "+B.bumpMapUv:"",B.normalMapUv?"#define NORMALMAP_UV "+B.normalMapUv:"",B.displacementMapUv?"#define DISPLACEMENTMAP_UV "+B.displacementMapUv:"",B.metalnessMapUv?"#define METALNESSMAP_UV "+B.metalnessMapUv:"",B.roughnessMapUv?"#define ROUGHNESSMAP_UV "+B.roughnessMapUv:"",B.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+B.anisotropyMapUv:"",B.clearcoatMapUv?"#define CLEARCOATMAP_UV "+B.clearcoatMapUv:"",B.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+B.clearcoatNormalMapUv:"",B.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+B.clearcoatRoughnessMapUv:"",B.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+B.iridescenceMapUv:"",B.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+B.iridescenceThicknessMapUv:"",B.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+B.sheenColorMapUv:"",B.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+B.sheenRoughnessMapUv:"",B.specularMapUv?"#define SPECULARMAP_UV "+B.specularMapUv:"",B.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+B.specularColorMapUv:"",B.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+B.specularIntensityMapUv:"",B.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+B.transmissionMapUv:"",B.thicknessMapUv?"#define THICKNESSMAP_UV "+B.thicknessMapUv:"",B.vertexTangents&&B.flatShading===!1?"#define USE_TANGENT":"",B.vertexColors?"#define USE_COLOR":"",B.vertexAlphas?"#define USE_COLOR_ALPHA":"",B.vertexUv1s?"#define USE_UV1":"",B.vertexUv2s?"#define USE_UV2":"",B.vertexUv3s?"#define USE_UV3":"",B.pointsUvs?"#define USE_POINTS_UV":"",B.flatShading?"#define FLAT_SHADED":"",B.skinning?"#define USE_SKINNING":"",B.morphTargets?"#define USE_MORPHTARGETS":"",B.morphNormals&&B.flatShading===!1?"#define USE_MORPHNORMALS":"",B.morphColors?"#define USE_MORPHCOLORS":"",B.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+B.morphTextureStride:"",B.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+B.morphTargetsCount:"",B.doubleSided?"#define DOUBLE_SIDED":"",B.flipSided?"#define FLIP_SIDED":"",B.shadowMapEnabled?"#define USE_SHADOWMAP":"",B.shadowMapEnabled?"#define "+e:"",B.sizeAttenuation?"#define USE_SIZEATTENUATION":"",B.numLightProbes>0?"#define USE_LIGHT_PROBES":"",B.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",B.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(EC).join(`
`),c=[bc(B),"#define SHADER_TYPE "+B.shaderType,"#define SHADER_NAME "+B.shaderName,i,B.useFog&&B.fog?"#define USE_FOG":"",B.useFog&&B.fogExp2?"#define FOG_EXP2":"",B.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",B.map?"#define USE_MAP":"",B.matcap?"#define USE_MATCAP":"",B.envMap?"#define USE_ENVMAP":"",B.envMap?"#define "+C:"",B.envMap?"#define "+t:"",B.envMap?"#define "+o:"",s?"#define CUBEUV_TEXEL_WIDTH "+s.texelWidth:"",s?"#define CUBEUV_TEXEL_HEIGHT "+s.texelHeight:"",s?"#define CUBEUV_MAX_MIP "+s.maxMip+".0":"",B.lightMap?"#define USE_LIGHTMAP":"",B.aoMap?"#define USE_AOMAP":"",B.bumpMap?"#define USE_BUMPMAP":"",B.normalMap?"#define USE_NORMALMAP":"",B.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",B.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",B.emissiveMap?"#define USE_EMISSIVEMAP":"",B.anisotropy?"#define USE_ANISOTROPY":"",B.anisotropyMap?"#define USE_ANISOTROPYMAP":"",B.clearcoat?"#define USE_CLEARCOAT":"",B.clearcoatMap?"#define USE_CLEARCOATMAP":"",B.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",B.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",B.dispersion?"#define USE_DISPERSION":"",B.iridescence?"#define USE_IRIDESCENCE":"",B.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",B.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",B.specularMap?"#define USE_SPECULARMAP":"",B.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",B.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",B.roughnessMap?"#define USE_ROUGHNESSMAP":"",B.metalnessMap?"#define USE_METALNESSMAP":"",B.alphaMap?"#define USE_ALPHAMAP":"",B.alphaTest?"#define USE_ALPHATEST":"",B.alphaHash?"#define USE_ALPHAHASH":"",B.sheen?"#define USE_SHEEN":"",B.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",B.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",B.transmission?"#define USE_TRANSMISSION":"",B.transmissionMap?"#define USE_TRANSMISSIONMAP":"",B.thicknessMap?"#define USE_THICKNESSMAP":"",B.vertexTangents&&B.flatShading===!1?"#define USE_TANGENT":"",B.vertexColors||B.instancingColor||B.batchingColor?"#define USE_COLOR":"",B.vertexAlphas?"#define USE_COLOR_ALPHA":"",B.vertexUv1s?"#define USE_UV1":"",B.vertexUv2s?"#define USE_UV2":"",B.vertexUv3s?"#define USE_UV3":"",B.pointsUvs?"#define USE_POINTS_UV":"",B.gradientMap?"#define USE_GRADIENTMAP":"",B.flatShading?"#define FLAT_SHADED":"",B.doubleSided?"#define DOUBLE_SIDED":"",B.flipSided?"#define FLIP_SIDED":"",B.shadowMapEnabled?"#define USE_SHADOWMAP":"",B.shadowMapEnabled?"#define "+e:"",B.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",B.numLightProbes>0?"#define USE_LIGHT_PROBES":"",B.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",B.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",B.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",B.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",B.toneMapping!==FQ?"#define TONE_MAPPING":"",B.toneMapping!==FQ?EB.tonemapping_pars_fragment:"",B.toneMapping!==FQ?Tf("toneMapping",B.toneMapping):"",B.dithering?"#define DITHERING":"",B.opaque?"#define OPAQUE":"",EB.colorspace_pars_fragment,Hf("linearToOutputTexel",B.outputColorSpace),Uf(),B.useDepthPacking?"#define DEPTH_PACKING "+B.depthPacking:"",`
`].filter(EC).join(`
`)),g=$n(g),g=yc(g,B),g=Wc(g,B),E=$n(E),E=yc(E,B),E=Wc(E,B),g=mc(g),E=mc(E),B.isRawShaderMaterial!==!0&&(r=`#version 300 es
`,h=[n,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+h,c=["#define varying in",B.glslVersion===xo?"":"layout(location = 0) out highp vec4 pc_fragColor;",B.glslVersion===xo?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+c);let F=r+h+g,M=r+c+E,j=Sc(Q,Q.VERTEX_SHADER,F),U=Sc(Q,Q.FRAGMENT_SHADER,M);Q.attachShader(I,j),Q.attachShader(I,U),B.index0AttributeName!==void 0?Q.bindAttribLocation(I,0,B.index0AttributeName):B.morphTargets===!0&&Q.bindAttribLocation(I,0,"position"),Q.linkProgram(I);function d(k){if(w.debug.checkShaderErrors){let O=Q.getProgramInfoLog(I)||"",V=Q.getShaderInfoLog(j)||"",Z=Q.getShaderInfoLog(U)||"",PA=O.trim(),T=V.trim(),N=Z.trim(),G=!0,l=!0;if(Q.getProgramParameter(I,Q.LINK_STATUS)===!1)if(G=!1,typeof w.debug.onShaderError=="function")w.debug.onShaderError(Q,I,j,U);else{let m=Lc(Q,j,"vertex"),BA=Lc(Q,U,"fragment");console.error("THREE.WebGLProgram: Shader Error "+Q.getError()+" - VALIDATE_STATUS "+Q.getProgramParameter(I,Q.VALIDATE_STATUS)+`

Material Name: `+k.name+`
Material Type: `+k.type+`

Program Info Log: `+PA+`
`+m+`
`+BA)}else PA!==""?console.warn("THREE.WebGLProgram: Program Info Log:",PA):(T===""||N==="")&&(l=!1);l&&(k.diagnostics={runnable:G,programLog:PA,vertexShader:{log:T,prefix:h},fragmentShader:{log:N,prefix:c}})}Q.deleteShader(j),Q.deleteShader(U),p=new lg(Q,I),f=Rf(Q,I)}let p;this.getUniforms=function(){return p===void 0&&d(this),p};let f;this.getAttributes=function(){return f===void 0&&d(this),f};let a=B.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return a===!1&&(a=Q.getProgramParameter(I,Ff)),a},this.destroy=function(){P.releaseStatesOfProgram(this),Q.deleteProgram(I),this.program=void 0},this.type=B.shaderType,this.name=B.shaderName,this.id=Mf++,this.cacheKey=A,this.usedTimes=1,this.program=I,this.vertexShader=j,this.fragmentShader=U,this}var Of=0,Ai=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(A){let B=A.vertexShader,P=A.fragmentShader,Q=this._getShaderStage(B),D=this._getShaderStage(P),g=this._getShaderCacheForMaterial(A);return g.has(Q)===!1&&(g.add(Q),Q.usedTimes++),g.has(D)===!1&&(g.add(D),D.usedTimes++),this}remove(A){let B=this.materialCache.get(A);for(let P of B)P.usedTimes--,P.usedTimes===0&&this.shaderCache.delete(P.code);return this.materialCache.delete(A),this}getVertexShaderID(A){return this._getShaderStage(A.vertexShader).id}getFragmentShaderID(A){return this._getShaderStage(A.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(A){let B=this.materialCache,P=B.get(A);return P===void 0&&(P=new Set,B.set(A,P)),P}_getShaderStage(A){let B=this.shaderCache,P=B.get(A);return P===void 0&&(P=new Bi(A),B.set(A,P)),P}},Bi=class{constructor(A){this.id=Of++,this.code=A,this.usedTimes=0}};function Lf(w,A,B,P,Q,D,g){let E=new Sw,e=new Ai,C=new Set,t=[],o=Q.logarithmicDepthBuffer,s=Q.vertexTextures,n=Q.precision,i={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function I(f){return C.add(f),f===0?"uv":`uv${f}`}function h(f,a,k,O,V){let Z=O.fog,PA=V.geometry,T=f.isMeshStandardMaterial?O.environment:null,N=(f.isMeshStandardMaterial?B:A).get(f.envMap||T),G=N&&N.mapping===Vw?N.image.height:null,l=i[f.type];f.precision!==null&&(n=Q.getMaxPrecision(f.precision),n!==f.precision&&console.warn("THREE.WebGLProgram.getParameters:",f.precision,"not supported, using",n,"instead."));let m=PA.morphAttributes.position||PA.morphAttributes.normal||PA.morphAttributes.color,BA=m!==void 0?m.length:0,X=0;PA.morphAttributes.position!==void 0&&(X=1),PA.morphAttributes.normal!==void 0&&(X=2),PA.morphAttributes.color!==void 0&&(X=3);let nA,hA,IA,b;if(l){let gB=eQ[l];nA=gB.vertexShader,hA=gB.fragmentShader}else nA=f.vertexShader,hA=f.fragmentShader,e.update(f),IA=e.getVertexShaderID(f),b=e.getFragmentShaderID(f);let W=w.getRenderTarget(),eA=w.state.buffers.depth.getReversed(),aA=V.isInstancedMesh===!0,v=V.isBatchedMesh===!0,_=!!f.map,iA=!!f.matcap,u=!!N,QA=!!f.aoMap,J=!!f.lightMap,$=!!f.bumpMap,wA=!!f.normalMap,rA=!!f.displacementMap,TA=!!f.emissiveMap,R=!!f.metalnessMap,RA=!!f.roughnessMap,zA=f.anisotropy>0,x=f.clearcoat>0,H=f.dispersion>0,y=f.iridescence>0,DA=f.sheen>0,gA=f.transmission>0,EA=zA&&!!f.anisotropyMap,kA=x&&!!f.clearcoatMap,CA=x&&!!f.clearcoatNormalMap,lA=x&&!!f.clearcoatRoughnessMap,pA=y&&!!f.iridescenceMap,FA=y&&!!f.iridescenceThicknessMap,xA=DA&&!!f.sheenColorMap,NA=DA&&!!f.sheenRoughnessMap,K=!!f.specularMap,sA=!!f.specularColorMap,cA=!!f.specularIntensityMap,L=gA&&!!f.transmissionMap,fA=gA&&!!f.thicknessMap,jA=!!f.gradientMap,vA=!!f.alphaMap,UA=f.alphaTest>0,MA=!!f.alphaHash,OA=!!f.extensions,VA=FQ;f.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(VA=w.toneMapping);let DB={shaderID:l,shaderType:f.type,shaderName:f.name,vertexShader:nA,fragmentShader:hA,defines:f.defines,customVertexShaderID:IA,customFragmentShaderID:b,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:n,batching:v,batchingColor:v&&V._colorsTexture!==null,instancing:aA,instancingColor:aA&&V.instanceColor!==null,instancingMorph:aA&&V.morphTexture!==null,supportsVertexTextures:s,outputColorSpace:W===null?w.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:ww,alphaToCoverage:!!f.alphaToCoverage,map:_,matcap:iA,envMap:u,envMapMode:u&&N.mapping,envMapCubeUVHeight:G,aoMap:QA,lightMap:J,bumpMap:$,normalMap:wA,displacementMap:s&&rA,emissiveMap:TA,normalMapObjectSpace:wA&&f.normalMapType===ln,normalMapTangentSpace:wA&&f.normalMapType===SQ,metalnessMap:R,roughnessMap:RA,anisotropy:zA,anisotropyMap:EA,clearcoat:x,clearcoatMap:kA,clearcoatNormalMap:CA,clearcoatRoughnessMap:lA,dispersion:H,iridescence:y,iridescenceMap:pA,iridescenceThicknessMap:FA,sheen:DA,sheenColorMap:xA,sheenRoughnessMap:NA,specularMap:K,specularColorMap:sA,specularIntensityMap:cA,transmission:gA,transmissionMap:L,thicknessMap:fA,gradientMap:jA,opaque:f.transparent===!1&&f.blending===Bw&&f.alphaToCoverage===!1,alphaMap:vA,alphaTest:UA,alphaHash:MA,combine:f.combine,mapUv:_&&I(f.map.channel),aoMapUv:QA&&I(f.aoMap.channel),lightMapUv:J&&I(f.lightMap.channel),bumpMapUv:$&&I(f.bumpMap.channel),normalMapUv:wA&&I(f.normalMap.channel),displacementMapUv:rA&&I(f.displacementMap.channel),emissiveMapUv:TA&&I(f.emissiveMap.channel),metalnessMapUv:R&&I(f.metalnessMap.channel),roughnessMapUv:RA&&I(f.roughnessMap.channel),anisotropyMapUv:EA&&I(f.anisotropyMap.channel),clearcoatMapUv:kA&&I(f.clearcoatMap.channel),clearcoatNormalMapUv:CA&&I(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:lA&&I(f.clearcoatRoughnessMap.channel),iridescenceMapUv:pA&&I(f.iridescenceMap.channel),iridescenceThicknessMapUv:FA&&I(f.iridescenceThicknessMap.channel),sheenColorMapUv:xA&&I(f.sheenColorMap.channel),sheenRoughnessMapUv:NA&&I(f.sheenRoughnessMap.channel),specularMapUv:K&&I(f.specularMap.channel),specularColorMapUv:sA&&I(f.specularColorMap.channel),specularIntensityMapUv:cA&&I(f.specularIntensityMap.channel),transmissionMapUv:L&&I(f.transmissionMap.channel),thicknessMapUv:fA&&I(f.thicknessMap.channel),alphaMapUv:vA&&I(f.alphaMap.channel),vertexTangents:!!PA.attributes.tangent&&(wA||zA),vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!PA.attributes.color&&PA.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!PA.attributes.uv&&(_||vA),fog:!!Z,useFog:f.fog===!0,fogExp2:!!Z&&Z.isFogExp2,flatShading:f.flatShading===!0&&f.wireframe===!1,sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:o,reversedDepthBuffer:eA,skinning:V.isSkinnedMesh===!0,morphTargets:PA.morphAttributes.position!==void 0,morphNormals:PA.morphAttributes.normal!==void 0,morphColors:PA.morphAttributes.color!==void 0,morphTargetsCount:BA,morphTextureStride:X,numDirLights:a.directional.length,numPointLights:a.point.length,numSpotLights:a.spot.length,numSpotLightMaps:a.spotLightMap.length,numRectAreaLights:a.rectArea.length,numHemiLights:a.hemi.length,numDirLightShadows:a.directionalShadowMap.length,numPointLightShadows:a.pointShadowMap.length,numSpotLightShadows:a.spotShadowMap.length,numSpotLightShadowsWithMaps:a.numSpotLightShadowsWithMaps,numLightProbes:a.numLightProbes,numClippingPlanes:g.numPlanes,numClipIntersection:g.numIntersection,dithering:f.dithering,shadowMapEnabled:w.shadowMap.enabled&&k.length>0,shadowMapType:w.shadowMap.type,toneMapping:VA,decodeVideoTexture:_&&f.map.isVideoTexture===!0&&oB.getTransfer(f.map.colorSpace)===rB,decodeVideoTextureEmissive:TA&&f.emissiveMap.isVideoTexture===!0&&oB.getTransfer(f.emissiveMap.colorSpace)===rB,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===YP,flipSided:f.side===tP,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionClipCullDistance:OA&&f.extensions.clipCullDistance===!0&&P.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(OA&&f.extensions.multiDraw===!0||v)&&P.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:P.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};return DB.vertexUv1s=C.has(1),DB.vertexUv2s=C.has(2),DB.vertexUv3s=C.has(3),C.clear(),DB}function c(f){let a=[];if(f.shaderID?a.push(f.shaderID):(a.push(f.customVertexShaderID),a.push(f.customFragmentShaderID)),f.defines!==void 0)for(let k in f.defines)a.push(k),a.push(f.defines[k]);return f.isRawShaderMaterial===!1&&(r(a,f),F(a,f),a.push(w.outputColorSpace)),a.push(f.customProgramCacheKey),a.join()}function r(f,a){f.push(a.precision),f.push(a.outputColorSpace),f.push(a.envMapMode),f.push(a.envMapCubeUVHeight),f.push(a.mapUv),f.push(a.alphaMapUv),f.push(a.lightMapUv),f.push(a.aoMapUv),f.push(a.bumpMapUv),f.push(a.normalMapUv),f.push(a.displacementMapUv),f.push(a.emissiveMapUv),f.push(a.metalnessMapUv),f.push(a.roughnessMapUv),f.push(a.anisotropyMapUv),f.push(a.clearcoatMapUv),f.push(a.clearcoatNormalMapUv),f.push(a.clearcoatRoughnessMapUv),f.push(a.iridescenceMapUv),f.push(a.iridescenceThicknessMapUv),f.push(a.sheenColorMapUv),f.push(a.sheenRoughnessMapUv),f.push(a.specularMapUv),f.push(a.specularColorMapUv),f.push(a.specularIntensityMapUv),f.push(a.transmissionMapUv),f.push(a.thicknessMapUv),f.push(a.combine),f.push(a.fogExp2),f.push(a.sizeAttenuation),f.push(a.morphTargetsCount),f.push(a.morphAttributeCount),f.push(a.numDirLights),f.push(a.numPointLights),f.push(a.numSpotLights),f.push(a.numSpotLightMaps),f.push(a.numHemiLights),f.push(a.numRectAreaLights),f.push(a.numDirLightShadows),f.push(a.numPointLightShadows),f.push(a.numSpotLightShadows),f.push(a.numSpotLightShadowsWithMaps),f.push(a.numLightProbes),f.push(a.shadowMapType),f.push(a.toneMapping),f.push(a.numClippingPlanes),f.push(a.numClipIntersection),f.push(a.depthPacking)}function F(f,a){E.disableAll(),a.supportsVertexTextures&&E.enable(0),a.instancing&&E.enable(1),a.instancingColor&&E.enable(2),a.instancingMorph&&E.enable(3),a.matcap&&E.enable(4),a.envMap&&E.enable(5),a.normalMapObjectSpace&&E.enable(6),a.normalMapTangentSpace&&E.enable(7),a.clearcoat&&E.enable(8),a.iridescence&&E.enable(9),a.alphaTest&&E.enable(10),a.vertexColors&&E.enable(11),a.vertexAlphas&&E.enable(12),a.vertexUv1s&&E.enable(13),a.vertexUv2s&&E.enable(14),a.vertexUv3s&&E.enable(15),a.vertexTangents&&E.enable(16),a.anisotropy&&E.enable(17),a.alphaHash&&E.enable(18),a.batching&&E.enable(19),a.dispersion&&E.enable(20),a.batchingColor&&E.enable(21),a.gradientMap&&E.enable(22),f.push(E.mask),E.disableAll(),a.fog&&E.enable(0),a.useFog&&E.enable(1),a.flatShading&&E.enable(2),a.logarithmicDepthBuffer&&E.enable(3),a.reversedDepthBuffer&&E.enable(4),a.skinning&&E.enable(5),a.morphTargets&&E.enable(6),a.morphNormals&&E.enable(7),a.morphColors&&E.enable(8),a.premultipliedAlpha&&E.enable(9),a.shadowMapEnabled&&E.enable(10),a.doubleSided&&E.enable(11),a.flipSided&&E.enable(12),a.useDepthPacking&&E.enable(13),a.dithering&&E.enable(14),a.transmission&&E.enable(15),a.sheen&&E.enable(16),a.opaque&&E.enable(17),a.pointsUvs&&E.enable(18),a.decodeVideoTexture&&E.enable(19),a.decodeVideoTextureEmissive&&E.enable(20),a.alphaToCoverage&&E.enable(21),f.push(E.mask)}function M(f){let a=i[f.type],k;if(a){let O=eQ[a];k=Nn.clone(O.uniforms)}else k=f.uniforms;return k}function j(f,a){let k;for(let O=0,V=t.length;O<V;O++){let Z=t[O];if(Z.cacheKey===a){k=Z,++k.usedTimes;break}}return k===void 0&&(k=new Sf(w,a,f,D),t.push(k)),k}function U(f){if(--f.usedTimes===0){let a=t.indexOf(f);t[a]=t[t.length-1],t.pop(),f.destroy()}}function d(f){e.remove(f)}function p(){e.dispose()}return{getParameters:h,getProgramCacheKey:c,getUniforms:M,acquireProgram:j,releaseProgram:U,releaseShaderCache:d,programs:t,dispose:p}}function yf(){let w=new WeakMap;function A(g){return w.has(g)}function B(g){let E=w.get(g);return E===void 0&&(E={},w.set(g,E)),E}function P(g){w.delete(g)}function Q(g,E,e){w.get(g)[E]=e}function D(){w=new WeakMap}return{has:A,get:B,remove:P,update:Q,dispose:D}}function Wf(w,A){return w.groupOrder!==A.groupOrder?w.groupOrder-A.groupOrder:w.renderOrder!==A.renderOrder?w.renderOrder-A.renderOrder:w.material.id!==A.material.id?w.material.id-A.material.id:w.z!==A.z?w.z-A.z:w.id-A.id}function Kc(w,A){return w.groupOrder!==A.groupOrder?w.groupOrder-A.groupOrder:w.renderOrder!==A.renderOrder?w.renderOrder-A.renderOrder:w.z!==A.z?A.z-w.z:w.id-A.id}function Jc(){let w=[],A=0,B=[],P=[],Q=[];function D(){A=0,B.length=0,P.length=0,Q.length=0}function g(o,s,n,i,I,h){let c=w[A];return c===void 0?(c={id:o.id,object:o,geometry:s,material:n,groupOrder:i,renderOrder:o.renderOrder,z:I,group:h},w[A]=c):(c.id=o.id,c.object=o,c.geometry=s,c.material=n,c.groupOrder=i,c.renderOrder=o.renderOrder,c.z=I,c.group=h),A++,c}function E(o,s,n,i,I,h){let c=g(o,s,n,i,I,h);n.transmission>0?P.push(c):n.transparent===!0?Q.push(c):B.push(c)}function e(o,s,n,i,I,h){let c=g(o,s,n,i,I,h);n.transmission>0?P.unshift(c):n.transparent===!0?Q.unshift(c):B.unshift(c)}function C(o,s){B.length>1&&B.sort(o||Wf),P.length>1&&P.sort(s||Kc),Q.length>1&&Q.sort(s||Kc)}function t(){for(let o=A,s=w.length;o<s;o++){let n=w[o];if(n.id===null)break;n.id=null,n.object=null,n.geometry=null,n.material=null,n.group=null}}return{opaque:B,transmissive:P,transparent:Q,init:D,push:E,unshift:e,finish:t,sort:C}}function mf(){let w=new WeakMap;function A(P,Q){let D=w.get(P),g;return D===void 0?(g=new Jc,w.set(P,[g])):Q>=D.length?(g=new Jc,D.push(g)):g=D[Q],g}function B(){w=new WeakMap}return{get:A,dispose:B}}function bf(){let w={};return{get:function(A){if(w[A.id]!==void 0)return w[A.id];let B;switch(A.type){case"DirectionalLight":B={direction:new Y,color:new YA};break;case"SpotLight":B={position:new Y,direction:new Y,color:new YA,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":B={position:new Y,color:new YA,distance:0,decay:0};break;case"HemisphereLight":B={direction:new Y,skyColor:new YA,groundColor:new YA};break;case"RectAreaLight":B={color:new YA,position:new Y,halfWidth:new Y,halfHeight:new Y};break}return w[A.id]=B,B}}}function Kf(){let w={};return{get:function(A){if(w[A.id]!==void 0)return w[A.id];let B;switch(A.type){case"DirectionalLight":B={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new HA};break;case"SpotLight":B={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new HA};break;case"PointLight":B={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new HA,shadowCameraNear:1,shadowCameraFar:1e3};break}return w[A.id]=B,B}}}var Jf=0;function Xf(w,A){return(A.castShadow?2:0)-(w.castShadow?2:0)+(A.map?1:0)-(w.map?1:0)}function Vf(w){let A=new bf,B=Kf(),P={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let C=0;C<9;C++)P.probe.push(new Y);let Q=new Y,D=new ZA,g=new ZA;function E(C){let t=0,o=0,s=0;for(let f=0;f<9;f++)P.probe[f].set(0,0,0);let n=0,i=0,I=0,h=0,c=0,r=0,F=0,M=0,j=0,U=0,d=0;C.sort(Xf);for(let f=0,a=C.length;f<a;f++){let k=C[f],O=k.color,V=k.intensity,Z=k.distance,PA=k.shadow&&k.shadow.map?k.shadow.map.texture:null;if(k.isAmbientLight)t+=O.r*V,o+=O.g*V,s+=O.b*V;else if(k.isLightProbe){for(let T=0;T<9;T++)P.probe[T].addScaledVector(k.sh.coefficients[T],V);d++}else if(k.isDirectionalLight){let T=A.get(k);if(T.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let N=k.shadow,G=B.get(k);G.shadowIntensity=N.intensity,G.shadowBias=N.bias,G.shadowNormalBias=N.normalBias,G.shadowRadius=N.radius,G.shadowMapSize=N.mapSize,P.directionalShadow[n]=G,P.directionalShadowMap[n]=PA,P.directionalShadowMatrix[n]=k.shadow.matrix,r++}P.directional[n]=T,n++}else if(k.isSpotLight){let T=A.get(k);T.position.setFromMatrixPosition(k.matrixWorld),T.color.copy(O).multiplyScalar(V),T.distance=Z,T.coneCos=Math.cos(k.angle),T.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),T.decay=k.decay,P.spot[I]=T;let N=k.shadow;if(k.map&&(P.spotLightMap[j]=k.map,j++,N.updateMatrices(k),k.castShadow&&U++),P.spotLightMatrix[I]=N.matrix,k.castShadow){let G=B.get(k);G.shadowIntensity=N.intensity,G.shadowBias=N.bias,G.shadowNormalBias=N.normalBias,G.shadowRadius=N.radius,G.shadowMapSize=N.mapSize,P.spotShadow[I]=G,P.spotShadowMap[I]=PA,M++}I++}else if(k.isRectAreaLight){let T=A.get(k);T.color.copy(O).multiplyScalar(V),T.halfWidth.set(k.width*.5,0,0),T.halfHeight.set(0,k.height*.5,0),P.rectArea[h]=T,h++}else if(k.isPointLight){let T=A.get(k);if(T.color.copy(k.color).multiplyScalar(k.intensity),T.distance=k.distance,T.decay=k.decay,k.castShadow){let N=k.shadow,G=B.get(k);G.shadowIntensity=N.intensity,G.shadowBias=N.bias,G.shadowNormalBias=N.normalBias,G.shadowRadius=N.radius,G.shadowMapSize=N.mapSize,G.shadowCameraNear=N.camera.near,G.shadowCameraFar=N.camera.far,P.pointShadow[i]=G,P.pointShadowMap[i]=PA,P.pointShadowMatrix[i]=k.shadow.matrix,F++}P.point[i]=T,i++}else if(k.isHemisphereLight){let T=A.get(k);T.skyColor.copy(k.color).multiplyScalar(V),T.groundColor.copy(k.groundColor).multiplyScalar(V),P.hemi[c]=T,c++}}h>0&&(w.has("OES_texture_float_linear")===!0?(P.rectAreaLTC1=GA.LTC_FLOAT_1,P.rectAreaLTC2=GA.LTC_FLOAT_2):(P.rectAreaLTC1=GA.LTC_HALF_1,P.rectAreaLTC2=GA.LTC_HALF_2)),P.ambient[0]=t,P.ambient[1]=o,P.ambient[2]=s;let p=P.hash;(p.directionalLength!==n||p.pointLength!==i||p.spotLength!==I||p.rectAreaLength!==h||p.hemiLength!==c||p.numDirectionalShadows!==r||p.numPointShadows!==F||p.numSpotShadows!==M||p.numSpotMaps!==j||p.numLightProbes!==d)&&(P.directional.length=n,P.spot.length=I,P.rectArea.length=h,P.point.length=i,P.hemi.length=c,P.directionalShadow.length=r,P.directionalShadowMap.length=r,P.pointShadow.length=F,P.pointShadowMap.length=F,P.spotShadow.length=M,P.spotShadowMap.length=M,P.directionalShadowMatrix.length=r,P.pointShadowMatrix.length=F,P.spotLightMatrix.length=M+j-U,P.spotLightMap.length=j,P.numSpotLightShadowsWithMaps=U,P.numLightProbes=d,p.directionalLength=n,p.pointLength=i,p.spotLength=I,p.rectAreaLength=h,p.hemiLength=c,p.numDirectionalShadows=r,p.numPointShadows=F,p.numSpotShadows=M,p.numSpotMaps=j,p.numLightProbes=d,P.version=Jf++)}function e(C,t){let o=0,s=0,n=0,i=0,I=0,h=t.matrixWorldInverse;for(let c=0,r=C.length;c<r;c++){let F=C[c];if(F.isDirectionalLight){let M=P.directional[o];M.direction.setFromMatrixPosition(F.matrixWorld),Q.setFromMatrixPosition(F.target.matrixWorld),M.direction.sub(Q),M.direction.transformDirection(h),o++}else if(F.isSpotLight){let M=P.spot[n];M.position.setFromMatrixPosition(F.matrixWorld),M.position.applyMatrix4(h),M.direction.setFromMatrixPosition(F.matrixWorld),Q.setFromMatrixPosition(F.target.matrixWorld),M.direction.sub(Q),M.direction.transformDirection(h),n++}else if(F.isRectAreaLight){let M=P.rectArea[i];M.position.setFromMatrixPosition(F.matrixWorld),M.position.applyMatrix4(h),g.identity(),D.copy(F.matrixWorld),D.premultiply(h),g.extractRotation(D),M.halfWidth.set(F.width*.5,0,0),M.halfHeight.set(0,F.height*.5,0),M.halfWidth.applyMatrix4(g),M.halfHeight.applyMatrix4(g),i++}else if(F.isPointLight){let M=P.point[s];M.position.setFromMatrixPosition(F.matrixWorld),M.position.applyMatrix4(h),s++}else if(F.isHemisphereLight){let M=P.hemi[I];M.direction.setFromMatrixPosition(F.matrixWorld),M.direction.transformDirection(h),I++}}}return{setup:E,setupView:e,state:P}}function Xc(w){let A=new Vf(w),B=[],P=[];function Q(t){C.camera=t,B.length=0,P.length=0}function D(t){B.push(t)}function g(t){P.push(t)}function E(){A.setup(B)}function e(t){A.setupView(B,t)}let C={lightsArray:B,shadowsArray:P,camera:null,lights:A,transmissionRenderTarget:{}};return{init:Q,state:C,setupLights:E,setupLightsView:e,pushLight:D,pushShadow:g}}function Zf(w){let A=new WeakMap;function B(Q,D=0){let g=A.get(Q),E;return g===void 0?(E=new Xc(w),A.set(Q,[E])):D>=g.length?(E=new Xc(w),g.push(E)):E=g[D],E}function P(){A=new WeakMap}return{get:B,dispose:P}}var qf=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,_f=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function $f(w,A,B){let P=new YQ,Q=new HA,D=new HA,g=new nB,E=new eg({depthPacking:Un}),e=new Cg,C={},t=B.maxTextureSize,o={[cQ]:tP,[tP]:cQ,[YP]:YP},s=new CP({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new HA},radius:{value:4}},vertexShader:qf,fragmentShader:_f}),n=s.clone();n.defines.HORIZONTAL_PASS=1;let i=new QB;i.setAttribute("position",new hB(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let I=new zB(i,s),h=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ho;let c=this.type;this.render=function(U,d,p){if(h.enabled===!1||h.autoUpdate===!1&&h.needsUpdate===!1||U.length===0)return;let f=w.getRenderTarget(),a=w.getActiveCubeFace(),k=w.getActiveMipmapLevel(),O=w.state;O.setBlending(rQ),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let V=c!==EQ&&this.type===EQ,Z=c===EQ&&this.type!==EQ;for(let PA=0,T=U.length;PA<T;PA++){let N=U[PA],G=N.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",N,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;Q.copy(G.mapSize);let l=G.getFrameExtents();if(Q.multiply(l),D.copy(G.mapSize),(Q.x>t||Q.y>t)&&(Q.x>t&&(D.x=Math.floor(t/l.x),Q.x=D.x*l.x,G.mapSize.x=D.x),Q.y>t&&(D.y=Math.floor(t/l.y),Q.y=D.y*l.y,G.mapSize.y=D.y)),G.map===null||V===!0||Z===!0){let BA=this.type!==EQ?{minFilter:$B,magFilter:$B}:{};G.map!==null&&G.map.dispose(),G.map=new pP(Q.x,Q.y,BA),G.map.texture.name=N.name+".shadowMap",G.camera.updateProjectionMatrix()}w.setRenderTarget(G.map),w.clear();let m=G.getViewportCount();for(let BA=0;BA<m;BA++){let X=G.getViewport(BA);g.set(D.x*X.x,D.y*X.y,D.x*X.z,D.y*X.w),O.viewport(g),G.updateMatrices(N,BA),P=G.getFrustum(),M(d,p,G.camera,N,this.type)}G.isPointLightShadow!==!0&&this.type===EQ&&r(G,p),G.needsUpdate=!1}c=this.type,h.needsUpdate=!1,w.setRenderTarget(f,a,k)};function r(U,d){let p=A.update(I);s.defines.VSM_SAMPLES!==U.blurSamples&&(s.defines.VSM_SAMPLES=U.blurSamples,n.defines.VSM_SAMPLES=U.blurSamples,s.needsUpdate=!0,n.needsUpdate=!0),U.mapPass===null&&(U.mapPass=new pP(Q.x,Q.y)),s.uniforms.shadow_pass.value=U.map.texture,s.uniforms.resolution.value=U.mapSize,s.uniforms.radius.value=U.radius,w.setRenderTarget(U.mapPass),w.clear(),w.renderBufferDirect(d,null,p,s,I,null),n.uniforms.shadow_pass.value=U.mapPass.texture,n.uniforms.resolution.value=U.mapSize,n.uniforms.radius.value=U.radius,w.setRenderTarget(U.map),w.clear(),w.renderBufferDirect(d,null,p,n,I,null)}function F(U,d,p,f){let a=null,k=p.isPointLight===!0?U.customDistanceMaterial:U.customDepthMaterial;if(k!==void 0)a=k;else if(a=p.isPointLight===!0?e:E,w.localClippingEnabled&&d.clipShadows===!0&&Array.isArray(d.clippingPlanes)&&d.clippingPlanes.length!==0||d.displacementMap&&d.displacementScale!==0||d.alphaMap&&d.alphaTest>0||d.map&&d.alphaTest>0||d.alphaToCoverage===!0){let O=a.uuid,V=d.uuid,Z=C[O];Z===void 0&&(Z={},C[O]=Z);let PA=Z[V];PA===void 0&&(PA=a.clone(),Z[V]=PA,d.addEventListener("dispose",j)),a=PA}if(a.visible=d.visible,a.wireframe=d.wireframe,f===EQ?a.side=d.shadowSide!==null?d.shadowSide:d.side:a.side=d.shadowSide!==null?d.shadowSide:o[d.side],a.alphaMap=d.alphaMap,a.alphaTest=d.alphaToCoverage===!0?.5:d.alphaTest,a.map=d.map,a.clipShadows=d.clipShadows,a.clippingPlanes=d.clippingPlanes,a.clipIntersection=d.clipIntersection,a.displacementMap=d.displacementMap,a.displacementScale=d.displacementScale,a.displacementBias=d.displacementBias,a.wireframeLinewidth=d.wireframeLinewidth,a.linewidth=d.linewidth,p.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let O=w.properties.get(a);O.light=p}return a}function M(U,d,p,f,a){if(U.visible===!1)return;if(U.layers.test(d.layers)&&(U.isMesh||U.isLine||U.isPoints)&&(U.castShadow||U.receiveShadow&&a===EQ)&&(!U.frustumCulled||P.intersectsObject(U))){U.modelViewMatrix.multiplyMatrices(p.matrixWorldInverse,U.matrixWorld);let V=A.update(U),Z=U.material;if(Array.isArray(Z)){let PA=V.groups;for(let T=0,N=PA.length;T<N;T++){let G=PA[T],l=Z[G.materialIndex];if(l&&l.visible){let m=F(U,l,f,a);U.onBeforeShadow(w,U,d,p,V,m,G),w.renderBufferDirect(p,null,V,m,U,G),U.onAfterShadow(w,U,d,p,V,m,G)}}}else if(Z.visible){let PA=F(U,Z,f,a);U.onBeforeShadow(w,U,d,p,V,PA,null),w.renderBufferDirect(p,null,V,PA,U,null),U.onAfterShadow(w,U,d,p,V,PA,null)}}let O=U.children;for(let V=0,Z=O.length;V<Z;V++)M(O[V],d,p,f,a)}function j(U){U.target.removeEventListener("dispose",j);for(let p in C){let f=C[p],a=U.target.uuid;a in f&&(f[a].dispose(),delete f[a])}}}var A4={[re]:Fe,[Me]:He,[ae]:Te,[Pw]:fe,[Fe]:re,[He]:Me,[Te]:ae,[fe]:Pw};function B4(w,A){function B(){let L=!1,fA=new nB,jA=null,vA=new nB(0,0,0,0);return{setMask:function(UA){jA!==UA&&!L&&(w.colorMask(UA,UA,UA,UA),jA=UA)},setLocked:function(UA){L=UA},setClear:function(UA,MA,OA,VA,DB){DB===!0&&(UA*=VA,MA*=VA,OA*=VA),fA.set(UA,MA,OA,VA),vA.equals(fA)===!1&&(w.clearColor(UA,MA,OA,VA),vA.copy(fA))},reset:function(){L=!1,jA=null,vA.set(-1,0,0,0)}}}function P(){let L=!1,fA=!1,jA=null,vA=null,UA=null;return{setReversed:function(MA){if(fA!==MA){let OA=A.get("EXT_clip_control");MA?OA.clipControlEXT(OA.LOWER_LEFT_EXT,OA.ZERO_TO_ONE_EXT):OA.clipControlEXT(OA.LOWER_LEFT_EXT,OA.NEGATIVE_ONE_TO_ONE_EXT),fA=MA;let VA=UA;UA=null,this.setClear(VA)}},getReversed:function(){return fA},setTest:function(MA){MA?W(w.DEPTH_TEST):eA(w.DEPTH_TEST)},setMask:function(MA){jA!==MA&&!L&&(w.depthMask(MA),jA=MA)},setFunc:function(MA){if(fA&&(MA=A4[MA]),vA!==MA){switch(MA){case re:w.depthFunc(w.NEVER);break;case Fe:w.depthFunc(w.ALWAYS);break;case Me:w.depthFunc(w.LESS);break;case Pw:w.depthFunc(w.LEQUAL);break;case ae:w.depthFunc(w.EQUAL);break;case fe:w.depthFunc(w.GEQUAL);break;case He:w.depthFunc(w.GREATER);break;case Te:w.depthFunc(w.NOTEQUAL);break;default:w.depthFunc(w.LEQUAL)}vA=MA}},setLocked:function(MA){L=MA},setClear:function(MA){UA!==MA&&(fA&&(MA=1-MA),w.clearDepth(MA),UA=MA)},reset:function(){L=!1,jA=null,vA=null,UA=null,fA=!1}}}function Q(){let L=!1,fA=null,jA=null,vA=null,UA=null,MA=null,OA=null,VA=null,DB=null;return{setTest:function(gB){L||(gB?W(w.STENCIL_TEST):eA(w.STENCIL_TEST))},setMask:function(gB){fA!==gB&&!L&&(w.stencilMask(gB),fA=gB)},setFunc:function(gB,OP,LP){(jA!==gB||vA!==OP||UA!==LP)&&(w.stencilFunc(gB,OP,LP),jA=gB,vA=OP,UA=LP)},setOp:function(gB,OP,LP){(MA!==gB||OA!==OP||VA!==LP)&&(w.stencilOp(gB,OP,LP),MA=gB,OA=OP,VA=LP)},setLocked:function(gB){L=gB},setClear:function(gB){DB!==gB&&(w.clearStencil(gB),DB=gB)},reset:function(){L=!1,fA=null,jA=null,vA=null,UA=null,MA=null,OA=null,VA=null,DB=null}}}let D=new B,g=new P,E=new Q,e=new WeakMap,C=new WeakMap,t={},o={},s=new WeakMap,n=[],i=null,I=!1,h=null,c=null,r=null,F=null,M=null,j=null,U=null,d=new YA(0,0,0),p=0,f=!1,a=null,k=null,O=null,V=null,Z=null,PA=w.getParameter(w.MAX_COMBINED_TEXTURE_IMAGE_UNITS),T=!1,N=0,G=w.getParameter(w.VERSION);G.indexOf("WebGL")!==-1?(N=parseFloat(/^WebGL (\d)/.exec(G)[1]),T=N>=1):G.indexOf("OpenGL ES")!==-1&&(N=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),T=N>=2);let l=null,m={},BA=w.getParameter(w.SCISSOR_BOX),X=w.getParameter(w.VIEWPORT),nA=new nB().fromArray(BA),hA=new nB().fromArray(X);function IA(L,fA,jA,vA){let UA=new Uint8Array(4),MA=w.createTexture();w.bindTexture(L,MA),w.texParameteri(L,w.TEXTURE_MIN_FILTER,w.NEAREST),w.texParameteri(L,w.TEXTURE_MAG_FILTER,w.NEAREST);for(let OA=0;OA<jA;OA++)L===w.TEXTURE_3D||L===w.TEXTURE_2D_ARRAY?w.texImage3D(fA,0,w.RGBA,1,1,vA,0,w.RGBA,w.UNSIGNED_BYTE,UA):w.texImage2D(fA+OA,0,w.RGBA,1,1,0,w.RGBA,w.UNSIGNED_BYTE,UA);return MA}let b={};b[w.TEXTURE_2D]=IA(w.TEXTURE_2D,w.TEXTURE_2D,1),b[w.TEXTURE_CUBE_MAP]=IA(w.TEXTURE_CUBE_MAP,w.TEXTURE_CUBE_MAP_POSITIVE_X,6),b[w.TEXTURE_2D_ARRAY]=IA(w.TEXTURE_2D_ARRAY,w.TEXTURE_2D_ARRAY,1,1),b[w.TEXTURE_3D]=IA(w.TEXTURE_3D,w.TEXTURE_3D,1,1),D.setClear(0,0,0,1),g.setClear(1),E.setClear(0),W(w.DEPTH_TEST),g.setFunc(Pw),$(!1),wA(co),W(w.CULL_FACE),QA(rQ);function W(L){t[L]!==!0&&(w.enable(L),t[L]=!0)}function eA(L){t[L]!==!1&&(w.disable(L),t[L]=!1)}function aA(L,fA){return o[L]!==fA?(w.bindFramebuffer(L,fA),o[L]=fA,L===w.DRAW_FRAMEBUFFER&&(o[w.FRAMEBUFFER]=fA),L===w.FRAMEBUFFER&&(o[w.DRAW_FRAMEBUFFER]=fA),!0):!1}function v(L,fA){let jA=n,vA=!1;if(L){jA=s.get(fA),jA===void 0&&(jA=[],s.set(fA,jA));let UA=L.textures;if(jA.length!==UA.length||jA[0]!==w.COLOR_ATTACHMENT0){for(let MA=0,OA=UA.length;MA<OA;MA++)jA[MA]=w.COLOR_ATTACHMENT0+MA;jA.length=UA.length,vA=!0}}else jA[0]!==w.BACK&&(jA[0]=w.BACK,vA=!0);vA&&w.drawBuffers(jA)}function _(L){return i!==L?(w.useProgram(L),i=L,!0):!1}let iA={[dQ]:w.FUNC_ADD,[Js]:w.FUNC_SUBTRACT,[Xs]:w.FUNC_REVERSE_SUBTRACT};iA[Vs]=w.MIN,iA[Zs]=w.MAX;let u={[qs]:w.ZERO,[_s]:w.ONE,[$s]:w.SRC_COLOR,[PE]:w.SRC_ALPHA,[Dn]:w.SRC_ALPHA_SATURATE,[Qn]:w.DST_COLOR,[Bn]:w.DST_ALPHA,[An]:w.ONE_MINUS_SRC_COLOR,[QE]:w.ONE_MINUS_SRC_ALPHA,[wn]:w.ONE_MINUS_DST_COLOR,[Pn]:w.ONE_MINUS_DST_ALPHA,[gn]:w.CONSTANT_COLOR,[En]:w.ONE_MINUS_CONSTANT_COLOR,[en]:w.CONSTANT_ALPHA,[Cn]:w.ONE_MINUS_CONSTANT_ALPHA};function QA(L,fA,jA,vA,UA,MA,OA,VA,DB,gB){if(L===rQ){I===!0&&(eA(w.BLEND),I=!1);return}if(I===!1&&(W(w.BLEND),I=!0),L!==Ks){if(L!==h||gB!==f){if((c!==dQ||M!==dQ)&&(w.blendEquation(w.FUNC_ADD),c=dQ,M=dQ),gB)switch(L){case Bw:w.blendFuncSeparate(w.ONE,w.ONE_MINUS_SRC_ALPHA,w.ONE,w.ONE_MINUS_SRC_ALPHA);break;case Io:w.blendFunc(w.ONE,w.ONE);break;case ro:w.blendFuncSeparate(w.ZERO,w.ONE_MINUS_SRC_COLOR,w.ZERO,w.ONE);break;case Fo:w.blendFuncSeparate(w.DST_COLOR,w.ONE_MINUS_SRC_ALPHA,w.ZERO,w.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case Bw:w.blendFuncSeparate(w.SRC_ALPHA,w.ONE_MINUS_SRC_ALPHA,w.ONE,w.ONE_MINUS_SRC_ALPHA);break;case Io:w.blendFuncSeparate(w.SRC_ALPHA,w.ONE,w.ONE,w.ONE);break;case ro:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Fo:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}r=null,F=null,j=null,U=null,d.set(0,0,0),p=0,h=L,f=gB}return}UA=UA||fA,MA=MA||jA,OA=OA||vA,(fA!==c||UA!==M)&&(w.blendEquationSeparate(iA[fA],iA[UA]),c=fA,M=UA),(jA!==r||vA!==F||MA!==j||OA!==U)&&(w.blendFuncSeparate(u[jA],u[vA],u[MA],u[OA]),r=jA,F=vA,j=MA,U=OA),(VA.equals(d)===!1||DB!==p)&&(w.blendColor(VA.r,VA.g,VA.b,DB),d.copy(VA),p=DB),h=L,f=!1}function J(L,fA){L.side===YP?eA(w.CULL_FACE):W(w.CULL_FACE);let jA=L.side===tP;fA&&(jA=!jA),$(jA),L.blending===Bw&&L.transparent===!1?QA(rQ):QA(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),g.setFunc(L.depthFunc),g.setTest(L.depthTest),g.setMask(L.depthWrite),D.setMask(L.colorWrite);let vA=L.stencilWrite;E.setTest(vA),vA&&(E.setMask(L.stencilWriteMask),E.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),E.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),TA(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?W(w.SAMPLE_ALPHA_TO_COVERAGE):eA(w.SAMPLE_ALPHA_TO_COVERAGE)}function $(L){a!==L&&(L?w.frontFace(w.CW):w.frontFace(w.CCW),a=L)}function wA(L){L!==Ws?(W(w.CULL_FACE),L!==k&&(L===co?w.cullFace(w.BACK):L===ms?w.cullFace(w.FRONT):w.cullFace(w.FRONT_AND_BACK))):eA(w.CULL_FACE),k=L}function rA(L){L!==O&&(T&&w.lineWidth(L),O=L)}function TA(L,fA,jA){L?(W(w.POLYGON_OFFSET_FILL),(V!==fA||Z!==jA)&&(w.polygonOffset(fA,jA),V=fA,Z=jA)):eA(w.POLYGON_OFFSET_FILL)}function R(L){L?W(w.SCISSOR_TEST):eA(w.SCISSOR_TEST)}function RA(L){L===void 0&&(L=w.TEXTURE0+PA-1),l!==L&&(w.activeTexture(L),l=L)}function zA(L,fA,jA){jA===void 0&&(l===null?jA=w.TEXTURE0+PA-1:jA=l);let vA=m[jA];vA===void 0&&(vA={type:void 0,texture:void 0},m[jA]=vA),(vA.type!==L||vA.texture!==fA)&&(l!==jA&&(w.activeTexture(jA),l=jA),w.bindTexture(L,fA||b[L]),vA.type=L,vA.texture=fA)}function x(){let L=m[l];L!==void 0&&L.type!==void 0&&(w.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function H(){try{w.compressedTexImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function y(){try{w.compressedTexImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function DA(){try{w.texSubImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function gA(){try{w.texSubImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function EA(){try{w.compressedTexSubImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function kA(){try{w.compressedTexSubImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function CA(){try{w.texStorage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function lA(){try{w.texStorage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function pA(){try{w.texImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function FA(){try{w.texImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function xA(L){nA.equals(L)===!1&&(w.scissor(L.x,L.y,L.z,L.w),nA.copy(L))}function NA(L){hA.equals(L)===!1&&(w.viewport(L.x,L.y,L.z,L.w),hA.copy(L))}function K(L,fA){let jA=C.get(fA);jA===void 0&&(jA=new WeakMap,C.set(fA,jA));let vA=jA.get(L);vA===void 0&&(vA=w.getUniformBlockIndex(fA,L.name),jA.set(L,vA))}function sA(L,fA){let vA=C.get(fA).get(L);e.get(fA)!==vA&&(w.uniformBlockBinding(fA,vA,L.__bindingPointIndex),e.set(fA,vA))}function cA(){w.disable(w.BLEND),w.disable(w.CULL_FACE),w.disable(w.DEPTH_TEST),w.disable(w.POLYGON_OFFSET_FILL),w.disable(w.SCISSOR_TEST),w.disable(w.STENCIL_TEST),w.disable(w.SAMPLE_ALPHA_TO_COVERAGE),w.blendEquation(w.FUNC_ADD),w.blendFunc(w.ONE,w.ZERO),w.blendFuncSeparate(w.ONE,w.ZERO,w.ONE,w.ZERO),w.blendColor(0,0,0,0),w.colorMask(!0,!0,!0,!0),w.clearColor(0,0,0,0),w.depthMask(!0),w.depthFunc(w.LESS),g.setReversed(!1),w.clearDepth(1),w.stencilMask(4294967295),w.stencilFunc(w.ALWAYS,0,4294967295),w.stencilOp(w.KEEP,w.KEEP,w.KEEP),w.clearStencil(0),w.cullFace(w.BACK),w.frontFace(w.CCW),w.polygonOffset(0,0),w.activeTexture(w.TEXTURE0),w.bindFramebuffer(w.FRAMEBUFFER,null),w.bindFramebuffer(w.DRAW_FRAMEBUFFER,null),w.bindFramebuffer(w.READ_FRAMEBUFFER,null),w.useProgram(null),w.lineWidth(1),w.scissor(0,0,w.canvas.width,w.canvas.height),w.viewport(0,0,w.canvas.width,w.canvas.height),t={},l=null,m={},o={},s=new WeakMap,n=[],i=null,I=!1,h=null,c=null,r=null,F=null,M=null,j=null,U=null,d=new YA(0,0,0),p=0,f=!1,a=null,k=null,O=null,V=null,Z=null,nA.set(0,0,w.canvas.width,w.canvas.height),hA.set(0,0,w.canvas.width,w.canvas.height),D.reset(),g.reset(),E.reset()}return{buffers:{color:D,depth:g,stencil:E},enable:W,disable:eA,bindFramebuffer:aA,drawBuffers:v,useProgram:_,setBlending:QA,setMaterial:J,setFlipSided:$,setCullFace:wA,setLineWidth:rA,setPolygonOffset:TA,setScissorTest:R,activeTexture:RA,bindTexture:zA,unbindTexture:x,compressedTexImage2D:H,compressedTexImage3D:y,texImage2D:pA,texImage3D:FA,updateUBOMapping:K,uniformBlockBinding:sA,texStorage2D:CA,texStorage3D:lA,texSubImage2D:DA,texSubImage3D:gA,compressedTexSubImage2D:EA,compressedTexSubImage3D:kA,scissor:xA,viewport:NA,reset:cA}}function P4(w,A,B,P,Q,D,g){let E=A.has("WEBGL_multisampled_render_to_texture")?A.get("WEBGL_multisampled_render_to_texture"):null,e=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),C=new HA,t=new WeakMap,o,s=new WeakMap,n=!1;try{n=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function i(x,H){return n?new OffscreenCanvas(x,H):LD("canvas")}function I(x,H,y){let DA=1,gA=zA(x);if((gA.width>y||gA.height>y)&&(DA=y/Math.max(gA.width,gA.height)),DA<1)if(typeof HTMLImageElement<"u"&&x instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&x instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&x instanceof ImageBitmap||typeof VideoFrame<"u"&&x instanceof VideoFrame){let EA=Math.floor(DA*gA.width),kA=Math.floor(DA*gA.height);o===void 0&&(o=i(EA,kA));let CA=H?i(EA,kA):o;return CA.width=EA,CA.height=kA,CA.getContext("2d").drawImage(x,0,0,EA,kA),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+gA.width+"x"+gA.height+") to ("+EA+"x"+kA+")."),CA}else return"data"in x&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+gA.width+"x"+gA.height+")."),x;return x}function h(x){return x.generateMipmaps}function c(x){w.generateMipmap(x)}function r(x){return x.isWebGLCubeRenderTarget?w.TEXTURE_CUBE_MAP:x.isWebGL3DRenderTarget?w.TEXTURE_3D:x.isWebGLArrayRenderTarget||x.isCompressedArrayTexture?w.TEXTURE_2D_ARRAY:w.TEXTURE_2D}function F(x,H,y,DA,gA=!1){if(x!==null){if(w[x]!==void 0)return w[x];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+x+"'")}let EA=H;if(H===w.RED&&(y===w.FLOAT&&(EA=w.R32F),y===w.HALF_FLOAT&&(EA=w.R16F),y===w.UNSIGNED_BYTE&&(EA=w.R8)),H===w.RED_INTEGER&&(y===w.UNSIGNED_BYTE&&(EA=w.R8UI),y===w.UNSIGNED_SHORT&&(EA=w.R16UI),y===w.UNSIGNED_INT&&(EA=w.R32UI),y===w.BYTE&&(EA=w.R8I),y===w.SHORT&&(EA=w.R16I),y===w.INT&&(EA=w.R32I)),H===w.RG&&(y===w.FLOAT&&(EA=w.RG32F),y===w.HALF_FLOAT&&(EA=w.RG16F),y===w.UNSIGNED_BYTE&&(EA=w.RG8)),H===w.RG_INTEGER&&(y===w.UNSIGNED_BYTE&&(EA=w.RG8UI),y===w.UNSIGNED_SHORT&&(EA=w.RG16UI),y===w.UNSIGNED_INT&&(EA=w.RG32UI),y===w.BYTE&&(EA=w.RG8I),y===w.SHORT&&(EA=w.RG16I),y===w.INT&&(EA=w.RG32I)),H===w.RGB_INTEGER&&(y===w.UNSIGNED_BYTE&&(EA=w.RGB8UI),y===w.UNSIGNED_SHORT&&(EA=w.RGB16UI),y===w.UNSIGNED_INT&&(EA=w.RGB32UI),y===w.BYTE&&(EA=w.RGB8I),y===w.SHORT&&(EA=w.RGB16I),y===w.INT&&(EA=w.RGB32I)),H===w.RGBA_INTEGER&&(y===w.UNSIGNED_BYTE&&(EA=w.RGBA8UI),y===w.UNSIGNED_SHORT&&(EA=w.RGBA16UI),y===w.UNSIGNED_INT&&(EA=w.RGBA32UI),y===w.BYTE&&(EA=w.RGBA8I),y===w.SHORT&&(EA=w.RGBA16I),y===w.INT&&(EA=w.RGBA32I)),H===w.RGB&&(y===w.UNSIGNED_INT_5_9_9_9_REV&&(EA=w.RGB9_E5),y===w.UNSIGNED_INT_10F_11F_11F_REV&&(EA=w.R11F_G11F_B10F)),H===w.RGBA){let kA=gA?SD:oB.getTransfer(DA);y===w.FLOAT&&(EA=w.RGBA32F),y===w.HALF_FLOAT&&(EA=w.RGBA16F),y===w.UNSIGNED_BYTE&&(EA=kA===rB?w.SRGB8_ALPHA8:w.RGBA8),y===w.UNSIGNED_SHORT_4_4_4_4&&(EA=w.RGBA4),y===w.UNSIGNED_SHORT_5_5_5_1&&(EA=w.RGB5_A1)}return(EA===w.R16F||EA===w.R32F||EA===w.RG16F||EA===w.RG32F||EA===w.RGBA16F||EA===w.RGBA32F)&&A.get("EXT_color_buffer_float"),EA}function M(x,H){let y;return x?H===null||H===aQ||H===$w?y=w.DEPTH24_STENCIL8:H===rP?y=w.DEPTH32F_STENCIL8:H===qw&&(y=w.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):H===null||H===aQ||H===$w?y=w.DEPTH_COMPONENT24:H===rP?y=w.DEPTH_COMPONENT32F:H===qw&&(y=w.DEPTH_COMPONENT16),y}function j(x,H){return h(x)===!0||x.isFramebufferTexture&&x.minFilter!==$B&&x.minFilter!==OB?Math.log2(Math.max(H.width,H.height))+1:x.mipmaps!==void 0&&x.mipmaps.length>0?x.mipmaps.length:x.isCompressedTexture&&Array.isArray(x.image)?H.mipmaps.length:1}function U(x){let H=x.target;H.removeEventListener("dispose",U),p(H),H.isVideoTexture&&t.delete(H)}function d(x){let H=x.target;H.removeEventListener("dispose",d),a(H)}function p(x){let H=P.get(x);if(H.__webglInit===void 0)return;let y=x.source,DA=s.get(y);if(DA){let gA=DA[H.__cacheKey];gA.usedTimes--,gA.usedTimes===0&&f(x),Object.keys(DA).length===0&&s.delete(y)}P.remove(x)}function f(x){let H=P.get(x);w.deleteTexture(H.__webglTexture);let y=x.source,DA=s.get(y);delete DA[H.__cacheKey],g.memory.textures--}function a(x){let H=P.get(x);if(x.depthTexture&&(x.depthTexture.dispose(),P.remove(x.depthTexture)),x.isWebGLCubeRenderTarget)for(let DA=0;DA<6;DA++){if(Array.isArray(H.__webglFramebuffer[DA]))for(let gA=0;gA<H.__webglFramebuffer[DA].length;gA++)w.deleteFramebuffer(H.__webglFramebuffer[DA][gA]);else w.deleteFramebuffer(H.__webglFramebuffer[DA]);H.__webglDepthbuffer&&w.deleteRenderbuffer(H.__webglDepthbuffer[DA])}else{if(Array.isArray(H.__webglFramebuffer))for(let DA=0;DA<H.__webglFramebuffer.length;DA++)w.deleteFramebuffer(H.__webglFramebuffer[DA]);else w.deleteFramebuffer(H.__webglFramebuffer);if(H.__webglDepthbuffer&&w.deleteRenderbuffer(H.__webglDepthbuffer),H.__webglMultisampledFramebuffer&&w.deleteFramebuffer(H.__webglMultisampledFramebuffer),H.__webglColorRenderbuffer)for(let DA=0;DA<H.__webglColorRenderbuffer.length;DA++)H.__webglColorRenderbuffer[DA]&&w.deleteRenderbuffer(H.__webglColorRenderbuffer[DA]);H.__webglDepthRenderbuffer&&w.deleteRenderbuffer(H.__webglDepthRenderbuffer)}let y=x.textures;for(let DA=0,gA=y.length;DA<gA;DA++){let EA=P.get(y[DA]);EA.__webglTexture&&(w.deleteTexture(EA.__webglTexture),g.memory.textures--),P.remove(y[DA])}P.remove(x)}let k=0;function O(){k=0}function V(){let x=k;return x>=Q.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+x+" texture units while this GPU supports only "+Q.maxTextures),k+=1,x}function Z(x){let H=[];return H.push(x.wrapS),H.push(x.wrapT),H.push(x.wrapR||0),H.push(x.magFilter),H.push(x.minFilter),H.push(x.anisotropy),H.push(x.internalFormat),H.push(x.format),H.push(x.type),H.push(x.generateMipmaps),H.push(x.premultiplyAlpha),H.push(x.flipY),H.push(x.unpackAlignment),H.push(x.colorSpace),H.join()}function PA(x,H){let y=P.get(x);if(x.isVideoTexture&&R(x),x.isRenderTargetTexture===!1&&x.isExternalTexture!==!0&&x.version>0&&y.__version!==x.version){let DA=x.image;if(DA===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(DA.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{b(y,x,H);return}}else x.isExternalTexture&&(y.__webglTexture=x.sourceTexture?x.sourceTexture:null);B.bindTexture(w.TEXTURE_2D,y.__webglTexture,w.TEXTURE0+H)}function T(x,H){let y=P.get(x);if(x.isRenderTargetTexture===!1&&x.version>0&&y.__version!==x.version){b(y,x,H);return}B.bindTexture(w.TEXTURE_2D_ARRAY,y.__webglTexture,w.TEXTURE0+H)}function N(x,H){let y=P.get(x);if(x.isRenderTargetTexture===!1&&x.version>0&&y.__version!==x.version){b(y,x,H);return}B.bindTexture(w.TEXTURE_3D,y.__webglTexture,w.TEXTURE0+H)}function G(x,H){let y=P.get(x);if(x.version>0&&y.__version!==x.version){W(y,x,H);return}B.bindTexture(w.TEXTURE_CUBE_MAP,y.__webglTexture,w.TEXTURE0+H)}let l={[Qw]:w.REPEAT,[IP]:w.CLAMP_TO_EDGE,[YD]:w.MIRRORED_REPEAT},m={[$B]:w.NEAREST,[Mo]:w.NEAREST_MIPMAP_NEAREST,[Zw]:w.NEAREST_MIPMAP_LINEAR,[OB]:w.LINEAR,[rg]:w.LINEAR_MIPMAP_NEAREST,[GP]:w.LINEAR_MIPMAP_LINEAR},BA={[jn]:w.NEVER,[dn]:w.ALWAYS,[Rn]:w.LESS,[uo]:w.LEQUAL,[un]:w.EQUAL,[kn]:w.GEQUAL,[xn]:w.GREATER,[zn]:w.NOTEQUAL};function X(x,H){if(H.type===rP&&A.has("OES_texture_float_linear")===!1&&(H.magFilter===OB||H.magFilter===rg||H.magFilter===Zw||H.magFilter===GP||H.minFilter===OB||H.minFilter===rg||H.minFilter===Zw||H.minFilter===GP)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),w.texParameteri(x,w.TEXTURE_WRAP_S,l[H.wrapS]),w.texParameteri(x,w.TEXTURE_WRAP_T,l[H.wrapT]),(x===w.TEXTURE_3D||x===w.TEXTURE_2D_ARRAY)&&w.texParameteri(x,w.TEXTURE_WRAP_R,l[H.wrapR]),w.texParameteri(x,w.TEXTURE_MAG_FILTER,m[H.magFilter]),w.texParameteri(x,w.TEXTURE_MIN_FILTER,m[H.minFilter]),H.compareFunction&&(w.texParameteri(x,w.TEXTURE_COMPARE_MODE,w.COMPARE_REF_TO_TEXTURE),w.texParameteri(x,w.TEXTURE_COMPARE_FUNC,BA[H.compareFunction])),A.has("EXT_texture_filter_anisotropic")===!0){if(H.magFilter===$B||H.minFilter!==Zw&&H.minFilter!==GP||H.type===rP&&A.has("OES_texture_float_linear")===!1)return;if(H.anisotropy>1||P.get(H).__currentAnisotropy){let y=A.get("EXT_texture_filter_anisotropic");w.texParameterf(x,y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(H.anisotropy,Q.getMaxAnisotropy())),P.get(H).__currentAnisotropy=H.anisotropy}}}function nA(x,H){let y=!1;x.__webglInit===void 0&&(x.__webglInit=!0,H.addEventListener("dispose",U));let DA=H.source,gA=s.get(DA);gA===void 0&&(gA={},s.set(DA,gA));let EA=Z(H);if(EA!==x.__cacheKey){gA[EA]===void 0&&(gA[EA]={texture:w.createTexture(),usedTimes:0},g.memory.textures++,y=!0),gA[EA].usedTimes++;let kA=gA[x.__cacheKey];kA!==void 0&&(gA[x.__cacheKey].usedTimes--,kA.usedTimes===0&&f(H)),x.__cacheKey=EA,x.__webglTexture=gA[EA].texture}return y}function hA(x,H,y){return Math.floor(Math.floor(x/y)/H)}function IA(x,H,y,DA){let EA=x.updateRanges;if(EA.length===0)B.texSubImage2D(w.TEXTURE_2D,0,0,0,H.width,H.height,y,DA,H.data);else{EA.sort((FA,xA)=>FA.start-xA.start);let kA=0;for(let FA=1;FA<EA.length;FA++){let xA=EA[kA],NA=EA[FA],K=xA.start+xA.count,sA=hA(NA.start,H.width,4),cA=hA(xA.start,H.width,4);NA.start<=K+1&&sA===cA&&hA(NA.start+NA.count-1,H.width,4)===sA?xA.count=Math.max(xA.count,NA.start+NA.count-xA.start):(++kA,EA[kA]=NA)}EA.length=kA+1;let CA=w.getParameter(w.UNPACK_ROW_LENGTH),lA=w.getParameter(w.UNPACK_SKIP_PIXELS),pA=w.getParameter(w.UNPACK_SKIP_ROWS);w.pixelStorei(w.UNPACK_ROW_LENGTH,H.width);for(let FA=0,xA=EA.length;FA<xA;FA++){let NA=EA[FA],K=Math.floor(NA.start/4),sA=Math.ceil(NA.count/4),cA=K%H.width,L=Math.floor(K/H.width),fA=sA,jA=1;w.pixelStorei(w.UNPACK_SKIP_PIXELS,cA),w.pixelStorei(w.UNPACK_SKIP_ROWS,L),B.texSubImage2D(w.TEXTURE_2D,0,cA,L,fA,jA,y,DA,H.data)}x.clearUpdateRanges(),w.pixelStorei(w.UNPACK_ROW_LENGTH,CA),w.pixelStorei(w.UNPACK_SKIP_PIXELS,lA),w.pixelStorei(w.UNPACK_SKIP_ROWS,pA)}}function b(x,H,y){let DA=w.TEXTURE_2D;(H.isDataArrayTexture||H.isCompressedArrayTexture)&&(DA=w.TEXTURE_2D_ARRAY),H.isData3DTexture&&(DA=w.TEXTURE_3D);let gA=nA(x,H),EA=H.source;B.bindTexture(DA,x.__webglTexture,w.TEXTURE0+y);let kA=P.get(EA);if(EA.version!==kA.__version||gA===!0){B.activeTexture(w.TEXTURE0+y);let CA=oB.getPrimaries(oB.workingColorSpace),lA=H.colorSpace===XP?null:oB.getPrimaries(H.colorSpace),pA=H.colorSpace===XP||CA===lA?w.NONE:w.BROWSER_DEFAULT_WEBGL;w.pixelStorei(w.UNPACK_FLIP_Y_WEBGL,H.flipY),w.pixelStorei(w.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),w.pixelStorei(w.UNPACK_ALIGNMENT,H.unpackAlignment),w.pixelStorei(w.UNPACK_COLORSPACE_CONVERSION_WEBGL,pA);let FA=I(H.image,!1,Q.maxTextureSize);FA=RA(H,FA);let xA=D.convert(H.format,H.colorSpace),NA=D.convert(H.type),K=F(H.internalFormat,xA,NA,H.colorSpace,H.isVideoTexture);X(DA,H);let sA,cA=H.mipmaps,L=H.isVideoTexture!==!0,fA=kA.__version===void 0||gA===!0,jA=EA.dataReady,vA=j(H,FA);if(H.isDepthTexture)K=M(H.format===AD,H.type),fA&&(L?B.texStorage2D(w.TEXTURE_2D,1,K,FA.width,FA.height):B.texImage2D(w.TEXTURE_2D,0,K,FA.width,FA.height,0,xA,NA,null));else if(H.isDataTexture)if(cA.length>0){L&&fA&&B.texStorage2D(w.TEXTURE_2D,vA,K,cA[0].width,cA[0].height);for(let UA=0,MA=cA.length;UA<MA;UA++)sA=cA[UA],L?jA&&B.texSubImage2D(w.TEXTURE_2D,UA,0,0,sA.width,sA.height,xA,NA,sA.data):B.texImage2D(w.TEXTURE_2D,UA,K,sA.width,sA.height,0,xA,NA,sA.data);H.generateMipmaps=!1}else L?(fA&&B.texStorage2D(w.TEXTURE_2D,vA,K,FA.width,FA.height),jA&&IA(H,FA,xA,NA)):B.texImage2D(w.TEXTURE_2D,0,K,FA.width,FA.height,0,xA,NA,FA.data);else if(H.isCompressedTexture)if(H.isCompressedArrayTexture){L&&fA&&B.texStorage3D(w.TEXTURE_2D_ARRAY,vA,K,cA[0].width,cA[0].height,FA.depth);for(let UA=0,MA=cA.length;UA<MA;UA++)if(sA=cA[UA],H.format!==eP)if(xA!==null)if(L){if(jA)if(H.layerUpdates.size>0){let OA=zo(sA.width,sA.height,H.format,H.type);for(let VA of H.layerUpdates){let DB=sA.data.subarray(VA*OA/sA.data.BYTES_PER_ELEMENT,(VA+1)*OA/sA.data.BYTES_PER_ELEMENT);B.compressedTexSubImage3D(w.TEXTURE_2D_ARRAY,UA,0,0,VA,sA.width,sA.height,1,xA,DB)}H.clearLayerUpdates()}else B.compressedTexSubImage3D(w.TEXTURE_2D_ARRAY,UA,0,0,0,sA.width,sA.height,FA.depth,xA,sA.data)}else B.compressedTexImage3D(w.TEXTURE_2D_ARRAY,UA,K,sA.width,sA.height,FA.depth,0,sA.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else L?jA&&B.texSubImage3D(w.TEXTURE_2D_ARRAY,UA,0,0,0,sA.width,sA.height,FA.depth,xA,NA,sA.data):B.texImage3D(w.TEXTURE_2D_ARRAY,UA,K,sA.width,sA.height,FA.depth,0,xA,NA,sA.data)}else{L&&fA&&B.texStorage2D(w.TEXTURE_2D,vA,K,cA[0].width,cA[0].height);for(let UA=0,MA=cA.length;UA<MA;UA++)sA=cA[UA],H.format!==eP?xA!==null?L?jA&&B.compressedTexSubImage2D(w.TEXTURE_2D,UA,0,0,sA.width,sA.height,xA,sA.data):B.compressedTexImage2D(w.TEXTURE_2D,UA,K,sA.width,sA.height,0,sA.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):L?jA&&B.texSubImage2D(w.TEXTURE_2D,UA,0,0,sA.width,sA.height,xA,NA,sA.data):B.texImage2D(w.TEXTURE_2D,UA,K,sA.width,sA.height,0,xA,NA,sA.data)}else if(H.isDataArrayTexture)if(L){if(fA&&B.texStorage3D(w.TEXTURE_2D_ARRAY,vA,K,FA.width,FA.height,FA.depth),jA)if(H.layerUpdates.size>0){let UA=zo(FA.width,FA.height,H.format,H.type);for(let MA of H.layerUpdates){let OA=FA.data.subarray(MA*UA/FA.data.BYTES_PER_ELEMENT,(MA+1)*UA/FA.data.BYTES_PER_ELEMENT);B.texSubImage3D(w.TEXTURE_2D_ARRAY,0,0,0,MA,FA.width,FA.height,1,xA,NA,OA)}H.clearLayerUpdates()}else B.texSubImage3D(w.TEXTURE_2D_ARRAY,0,0,0,0,FA.width,FA.height,FA.depth,xA,NA,FA.data)}else B.texImage3D(w.TEXTURE_2D_ARRAY,0,K,FA.width,FA.height,FA.depth,0,xA,NA,FA.data);else if(H.isData3DTexture)L?(fA&&B.texStorage3D(w.TEXTURE_3D,vA,K,FA.width,FA.height,FA.depth),jA&&B.texSubImage3D(w.TEXTURE_3D,0,0,0,0,FA.width,FA.height,FA.depth,xA,NA,FA.data)):B.texImage3D(w.TEXTURE_3D,0,K,FA.width,FA.height,FA.depth,0,xA,NA,FA.data);else if(H.isFramebufferTexture){if(fA)if(L)B.texStorage2D(w.TEXTURE_2D,vA,K,FA.width,FA.height);else{let UA=FA.width,MA=FA.height;for(let OA=0;OA<vA;OA++)B.texImage2D(w.TEXTURE_2D,OA,K,UA,MA,0,xA,NA,null),UA>>=1,MA>>=1}}else if(cA.length>0){if(L&&fA){let UA=zA(cA[0]);B.texStorage2D(w.TEXTURE_2D,vA,K,UA.width,UA.height)}for(let UA=0,MA=cA.length;UA<MA;UA++)sA=cA[UA],L?jA&&B.texSubImage2D(w.TEXTURE_2D,UA,0,0,xA,NA,sA):B.texImage2D(w.TEXTURE_2D,UA,K,xA,NA,sA);H.generateMipmaps=!1}else if(L){if(fA){let UA=zA(FA);B.texStorage2D(w.TEXTURE_2D,vA,K,UA.width,UA.height)}jA&&B.texSubImage2D(w.TEXTURE_2D,0,0,0,xA,NA,FA)}else B.texImage2D(w.TEXTURE_2D,0,K,xA,NA,FA);h(H)&&c(DA),kA.__version=EA.version,H.onUpdate&&H.onUpdate(H)}x.__version=H.version}function W(x,H,y){if(H.image.length!==6)return;let DA=nA(x,H),gA=H.source;B.bindTexture(w.TEXTURE_CUBE_MAP,x.__webglTexture,w.TEXTURE0+y);let EA=P.get(gA);if(gA.version!==EA.__version||DA===!0){B.activeTexture(w.TEXTURE0+y);let kA=oB.getPrimaries(oB.workingColorSpace),CA=H.colorSpace===XP?null:oB.getPrimaries(H.colorSpace),lA=H.colorSpace===XP||kA===CA?w.NONE:w.BROWSER_DEFAULT_WEBGL;w.pixelStorei(w.UNPACK_FLIP_Y_WEBGL,H.flipY),w.pixelStorei(w.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),w.pixelStorei(w.UNPACK_ALIGNMENT,H.unpackAlignment),w.pixelStorei(w.UNPACK_COLORSPACE_CONVERSION_WEBGL,lA);let pA=H.isCompressedTexture||H.image[0].isCompressedTexture,FA=H.image[0]&&H.image[0].isDataTexture,xA=[];for(let MA=0;MA<6;MA++)!pA&&!FA?xA[MA]=I(H.image[MA],!0,Q.maxCubemapSize):xA[MA]=FA?H.image[MA].image:H.image[MA],xA[MA]=RA(H,xA[MA]);let NA=xA[0],K=D.convert(H.format,H.colorSpace),sA=D.convert(H.type),cA=F(H.internalFormat,K,sA,H.colorSpace),L=H.isVideoTexture!==!0,fA=EA.__version===void 0||DA===!0,jA=gA.dataReady,vA=j(H,NA);X(w.TEXTURE_CUBE_MAP,H);let UA;if(pA){L&&fA&&B.texStorage2D(w.TEXTURE_CUBE_MAP,vA,cA,NA.width,NA.height);for(let MA=0;MA<6;MA++){UA=xA[MA].mipmaps;for(let OA=0;OA<UA.length;OA++){let VA=UA[OA];H.format!==eP?K!==null?L?jA&&B.compressedTexSubImage2D(w.TEXTURE_CUBE_MAP_POSITIVE_X+MA,OA,0,0,VA.width,VA.height,K,VA.data):B.compressedTexImage2D(w.TEXTURE_CUBE_MAP_POSITIVE_X+MA,OA,cA,VA.width,VA.height,0,VA.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):L?jA&&B.texSubImage2D(w.TEXTURE_CUBE_MAP_POSITIVE_X+MA,OA,0,0,VA.width,VA.height,K,sA,VA.data):B.texImage2D(w.TEXTURE_CUBE_MAP_POSITIVE_X+MA,OA,cA,VA.width,VA.height,0,K,sA,VA.data)}}}else{if(UA=H.mipmaps,L&&fA){UA.length>0&&vA++;let MA=zA(xA[0]);B.texStorage2D(w.TEXTURE_CUBE_MAP,vA,cA,MA.width,MA.height)}for(let MA=0;MA<6;MA++)if(FA){L?jA&&B.texSubImage2D(w.TEXTURE_CUBE_MAP_POSITIVE_X+MA,0,0,0,xA[MA].width,xA[MA].height,K,sA,xA[MA].data):B.texImage2D(w.TEXTURE_CUBE_MAP_POSITIVE_X+MA,0,cA,xA[MA].width,xA[MA].height,0,K,sA,xA[MA].data);for(let OA=0;OA<UA.length;OA++){let DB=UA[OA].image[MA].image;L?jA&&B.texSubImage2D(w.TEXTURE_CUBE_MAP_POSITIVE_X+MA,OA+1,0,0,DB.width,DB.height,K,sA,DB.data):B.texImage2D(w.TEXTURE_CUBE_MAP_POSITIVE_X+MA,OA+1,cA,DB.width,DB.height,0,K,sA,DB.data)}}else{L?jA&&B.texSubImage2D(w.TEXTURE_CUBE_MAP_POSITIVE_X+MA,0,0,0,K,sA,xA[MA]):B.texImage2D(w.TEXTURE_CUBE_MAP_POSITIVE_X+MA,0,cA,K,sA,xA[MA]);for(let OA=0;OA<UA.length;OA++){let VA=UA[OA];L?jA&&B.texSubImage2D(w.TEXTURE_CUBE_MAP_POSITIVE_X+MA,OA+1,0,0,K,sA,VA.image[MA]):B.texImage2D(w.TEXTURE_CUBE_MAP_POSITIVE_X+MA,OA+1,cA,K,sA,VA.image[MA])}}}h(H)&&c(w.TEXTURE_CUBE_MAP),EA.__version=gA.version,H.onUpdate&&H.onUpdate(H)}x.__version=H.version}function eA(x,H,y,DA,gA,EA){let kA=D.convert(y.format,y.colorSpace),CA=D.convert(y.type),lA=F(y.internalFormat,kA,CA,y.colorSpace),pA=P.get(H),FA=P.get(y);if(FA.__renderTarget=H,!pA.__hasExternalTextures){let xA=Math.max(1,H.width>>EA),NA=Math.max(1,H.height>>EA);gA===w.TEXTURE_3D||gA===w.TEXTURE_2D_ARRAY?B.texImage3D(gA,EA,lA,xA,NA,H.depth,0,kA,CA,null):B.texImage2D(gA,EA,lA,xA,NA,0,kA,CA,null)}B.bindFramebuffer(w.FRAMEBUFFER,x),TA(H)?E.framebufferTexture2DMultisampleEXT(w.FRAMEBUFFER,DA,gA,FA.__webglTexture,0,rA(H)):(gA===w.TEXTURE_2D||gA>=w.TEXTURE_CUBE_MAP_POSITIVE_X&&gA<=w.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&w.framebufferTexture2D(w.FRAMEBUFFER,DA,gA,FA.__webglTexture,EA),B.bindFramebuffer(w.FRAMEBUFFER,null)}function aA(x,H,y){if(w.bindRenderbuffer(w.RENDERBUFFER,x),H.depthBuffer){let DA=H.depthTexture,gA=DA&&DA.isDepthTexture?DA.type:null,EA=M(H.stencilBuffer,gA),kA=H.stencilBuffer?w.DEPTH_STENCIL_ATTACHMENT:w.DEPTH_ATTACHMENT,CA=rA(H);TA(H)?E.renderbufferStorageMultisampleEXT(w.RENDERBUFFER,CA,EA,H.width,H.height):y?w.renderbufferStorageMultisample(w.RENDERBUFFER,CA,EA,H.width,H.height):w.renderbufferStorage(w.RENDERBUFFER,EA,H.width,H.height),w.framebufferRenderbuffer(w.FRAMEBUFFER,kA,w.RENDERBUFFER,x)}else{let DA=H.textures;for(let gA=0;gA<DA.length;gA++){let EA=DA[gA],kA=D.convert(EA.format,EA.colorSpace),CA=D.convert(EA.type),lA=F(EA.internalFormat,kA,CA,EA.colorSpace),pA=rA(H);y&&TA(H)===!1?w.renderbufferStorageMultisample(w.RENDERBUFFER,pA,lA,H.width,H.height):TA(H)?E.renderbufferStorageMultisampleEXT(w.RENDERBUFFER,pA,lA,H.width,H.height):w.renderbufferStorage(w.RENDERBUFFER,lA,H.width,H.height)}}w.bindRenderbuffer(w.RENDERBUFFER,null)}function v(x,H){if(H&&H.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(B.bindFramebuffer(w.FRAMEBUFFER,x),!(H.depthTexture&&H.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let DA=P.get(H.depthTexture);DA.__renderTarget=H,(!DA.__webglTexture||H.depthTexture.image.width!==H.width||H.depthTexture.image.height!==H.height)&&(H.depthTexture.image.width=H.width,H.depthTexture.image.height=H.height,H.depthTexture.needsUpdate=!0),PA(H.depthTexture,0);let gA=DA.__webglTexture,EA=rA(H);if(H.depthTexture.format===pw)TA(H)?E.framebufferTexture2DMultisampleEXT(w.FRAMEBUFFER,w.DEPTH_ATTACHMENT,w.TEXTURE_2D,gA,0,EA):w.framebufferTexture2D(w.FRAMEBUFFER,w.DEPTH_ATTACHMENT,w.TEXTURE_2D,gA,0);else if(H.depthTexture.format===AD)TA(H)?E.framebufferTexture2DMultisampleEXT(w.FRAMEBUFFER,w.DEPTH_STENCIL_ATTACHMENT,w.TEXTURE_2D,gA,0,EA):w.framebufferTexture2D(w.FRAMEBUFFER,w.DEPTH_STENCIL_ATTACHMENT,w.TEXTURE_2D,gA,0);else throw new Error("Unknown depthTexture format")}function _(x){let H=P.get(x),y=x.isWebGLCubeRenderTarget===!0;if(H.__boundDepthTexture!==x.depthTexture){let DA=x.depthTexture;if(H.__depthDisposeCallback&&H.__depthDisposeCallback(),DA){let gA=()=>{delete H.__boundDepthTexture,delete H.__depthDisposeCallback,DA.removeEventListener("dispose",gA)};DA.addEventListener("dispose",gA),H.__depthDisposeCallback=gA}H.__boundDepthTexture=DA}if(x.depthTexture&&!H.__autoAllocateDepthBuffer){if(y)throw new Error("target.depthTexture not supported in Cube render targets");let DA=x.texture.mipmaps;DA&&DA.length>0?v(H.__webglFramebuffer[0],x):v(H.__webglFramebuffer,x)}else if(y){H.__webglDepthbuffer=[];for(let DA=0;DA<6;DA++)if(B.bindFramebuffer(w.FRAMEBUFFER,H.__webglFramebuffer[DA]),H.__webglDepthbuffer[DA]===void 0)H.__webglDepthbuffer[DA]=w.createRenderbuffer(),aA(H.__webglDepthbuffer[DA],x,!1);else{let gA=x.stencilBuffer?w.DEPTH_STENCIL_ATTACHMENT:w.DEPTH_ATTACHMENT,EA=H.__webglDepthbuffer[DA];w.bindRenderbuffer(w.RENDERBUFFER,EA),w.framebufferRenderbuffer(w.FRAMEBUFFER,gA,w.RENDERBUFFER,EA)}}else{let DA=x.texture.mipmaps;if(DA&&DA.length>0?B.bindFramebuffer(w.FRAMEBUFFER,H.__webglFramebuffer[0]):B.bindFramebuffer(w.FRAMEBUFFER,H.__webglFramebuffer),H.__webglDepthbuffer===void 0)H.__webglDepthbuffer=w.createRenderbuffer(),aA(H.__webglDepthbuffer,x,!1);else{let gA=x.stencilBuffer?w.DEPTH_STENCIL_ATTACHMENT:w.DEPTH_ATTACHMENT,EA=H.__webglDepthbuffer;w.bindRenderbuffer(w.RENDERBUFFER,EA),w.framebufferRenderbuffer(w.FRAMEBUFFER,gA,w.RENDERBUFFER,EA)}}B.bindFramebuffer(w.FRAMEBUFFER,null)}function iA(x,H,y){let DA=P.get(x);H!==void 0&&eA(DA.__webglFramebuffer,x,x.texture,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,0),y!==void 0&&_(x)}function u(x){let H=x.texture,y=P.get(x),DA=P.get(H);x.addEventListener("dispose",d);let gA=x.textures,EA=x.isWebGLCubeRenderTarget===!0,kA=gA.length>1;if(kA||(DA.__webglTexture===void 0&&(DA.__webglTexture=w.createTexture()),DA.__version=H.version,g.memory.textures++),EA){y.__webglFramebuffer=[];for(let CA=0;CA<6;CA++)if(H.mipmaps&&H.mipmaps.length>0){y.__webglFramebuffer[CA]=[];for(let lA=0;lA<H.mipmaps.length;lA++)y.__webglFramebuffer[CA][lA]=w.createFramebuffer()}else y.__webglFramebuffer[CA]=w.createFramebuffer()}else{if(H.mipmaps&&H.mipmaps.length>0){y.__webglFramebuffer=[];for(let CA=0;CA<H.mipmaps.length;CA++)y.__webglFramebuffer[CA]=w.createFramebuffer()}else y.__webglFramebuffer=w.createFramebuffer();if(kA)for(let CA=0,lA=gA.length;CA<lA;CA++){let pA=P.get(gA[CA]);pA.__webglTexture===void 0&&(pA.__webglTexture=w.createTexture(),g.memory.textures++)}if(x.samples>0&&TA(x)===!1){y.__webglMultisampledFramebuffer=w.createFramebuffer(),y.__webglColorRenderbuffer=[],B.bindFramebuffer(w.FRAMEBUFFER,y.__webglMultisampledFramebuffer);for(let CA=0;CA<gA.length;CA++){let lA=gA[CA];y.__webglColorRenderbuffer[CA]=w.createRenderbuffer(),w.bindRenderbuffer(w.RENDERBUFFER,y.__webglColorRenderbuffer[CA]);let pA=D.convert(lA.format,lA.colorSpace),FA=D.convert(lA.type),xA=F(lA.internalFormat,pA,FA,lA.colorSpace,x.isXRRenderTarget===!0),NA=rA(x);w.renderbufferStorageMultisample(w.RENDERBUFFER,NA,xA,x.width,x.height),w.framebufferRenderbuffer(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0+CA,w.RENDERBUFFER,y.__webglColorRenderbuffer[CA])}w.bindRenderbuffer(w.RENDERBUFFER,null),x.depthBuffer&&(y.__webglDepthRenderbuffer=w.createRenderbuffer(),aA(y.__webglDepthRenderbuffer,x,!0)),B.bindFramebuffer(w.FRAMEBUFFER,null)}}if(EA){B.bindTexture(w.TEXTURE_CUBE_MAP,DA.__webglTexture),X(w.TEXTURE_CUBE_MAP,H);for(let CA=0;CA<6;CA++)if(H.mipmaps&&H.mipmaps.length>0)for(let lA=0;lA<H.mipmaps.length;lA++)eA(y.__webglFramebuffer[CA][lA],x,H,w.COLOR_ATTACHMENT0,w.TEXTURE_CUBE_MAP_POSITIVE_X+CA,lA);else eA(y.__webglFramebuffer[CA],x,H,w.COLOR_ATTACHMENT0,w.TEXTURE_CUBE_MAP_POSITIVE_X+CA,0);h(H)&&c(w.TEXTURE_CUBE_MAP),B.unbindTexture()}else if(kA){for(let CA=0,lA=gA.length;CA<lA;CA++){let pA=gA[CA],FA=P.get(pA),xA=w.TEXTURE_2D;(x.isWebGL3DRenderTarget||x.isWebGLArrayRenderTarget)&&(xA=x.isWebGL3DRenderTarget?w.TEXTURE_3D:w.TEXTURE_2D_ARRAY),B.bindTexture(xA,FA.__webglTexture),X(xA,pA),eA(y.__webglFramebuffer,x,pA,w.COLOR_ATTACHMENT0+CA,xA,0),h(pA)&&c(xA)}B.unbindTexture()}else{let CA=w.TEXTURE_2D;if((x.isWebGL3DRenderTarget||x.isWebGLArrayRenderTarget)&&(CA=x.isWebGL3DRenderTarget?w.TEXTURE_3D:w.TEXTURE_2D_ARRAY),B.bindTexture(CA,DA.__webglTexture),X(CA,H),H.mipmaps&&H.mipmaps.length>0)for(let lA=0;lA<H.mipmaps.length;lA++)eA(y.__webglFramebuffer[lA],x,H,w.COLOR_ATTACHMENT0,CA,lA);else eA(y.__webglFramebuffer,x,H,w.COLOR_ATTACHMENT0,CA,0);h(H)&&c(CA),B.unbindTexture()}x.depthBuffer&&_(x)}function QA(x){let H=x.textures;for(let y=0,DA=H.length;y<DA;y++){let gA=H[y];if(h(gA)){let EA=r(x),kA=P.get(gA).__webglTexture;B.bindTexture(EA,kA),c(EA),B.unbindTexture()}}}let J=[],$=[];function wA(x){if(x.samples>0){if(TA(x)===!1){let H=x.textures,y=x.width,DA=x.height,gA=w.COLOR_BUFFER_BIT,EA=x.stencilBuffer?w.DEPTH_STENCIL_ATTACHMENT:w.DEPTH_ATTACHMENT,kA=P.get(x),CA=H.length>1;if(CA)for(let pA=0;pA<H.length;pA++)B.bindFramebuffer(w.FRAMEBUFFER,kA.__webglMultisampledFramebuffer),w.framebufferRenderbuffer(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0+pA,w.RENDERBUFFER,null),B.bindFramebuffer(w.FRAMEBUFFER,kA.__webglFramebuffer),w.framebufferTexture2D(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0+pA,w.TEXTURE_2D,null,0);B.bindFramebuffer(w.READ_FRAMEBUFFER,kA.__webglMultisampledFramebuffer);let lA=x.texture.mipmaps;lA&&lA.length>0?B.bindFramebuffer(w.DRAW_FRAMEBUFFER,kA.__webglFramebuffer[0]):B.bindFramebuffer(w.DRAW_FRAMEBUFFER,kA.__webglFramebuffer);for(let pA=0;pA<H.length;pA++){if(x.resolveDepthBuffer&&(x.depthBuffer&&(gA|=w.DEPTH_BUFFER_BIT),x.stencilBuffer&&x.resolveStencilBuffer&&(gA|=w.STENCIL_BUFFER_BIT)),CA){w.framebufferRenderbuffer(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.RENDERBUFFER,kA.__webglColorRenderbuffer[pA]);let FA=P.get(H[pA]).__webglTexture;w.framebufferTexture2D(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,FA,0)}w.blitFramebuffer(0,0,y,DA,0,0,y,DA,gA,w.NEAREST),e===!0&&(J.length=0,$.length=0,J.push(w.COLOR_ATTACHMENT0+pA),x.depthBuffer&&x.resolveDepthBuffer===!1&&(J.push(EA),$.push(EA),w.invalidateFramebuffer(w.DRAW_FRAMEBUFFER,$)),w.invalidateFramebuffer(w.READ_FRAMEBUFFER,J))}if(B.bindFramebuffer(w.READ_FRAMEBUFFER,null),B.bindFramebuffer(w.DRAW_FRAMEBUFFER,null),CA)for(let pA=0;pA<H.length;pA++){B.bindFramebuffer(w.FRAMEBUFFER,kA.__webglMultisampledFramebuffer),w.framebufferRenderbuffer(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0+pA,w.RENDERBUFFER,kA.__webglColorRenderbuffer[pA]);let FA=P.get(H[pA]).__webglTexture;B.bindFramebuffer(w.FRAMEBUFFER,kA.__webglFramebuffer),w.framebufferTexture2D(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0+pA,w.TEXTURE_2D,FA,0)}B.bindFramebuffer(w.DRAW_FRAMEBUFFER,kA.__webglMultisampledFramebuffer)}else if(x.depthBuffer&&x.resolveDepthBuffer===!1&&e){let H=x.stencilBuffer?w.DEPTH_STENCIL_ATTACHMENT:w.DEPTH_ATTACHMENT;w.invalidateFramebuffer(w.DRAW_FRAMEBUFFER,[H])}}}function rA(x){return Math.min(Q.maxSamples,x.samples)}function TA(x){let H=P.get(x);return x.samples>0&&A.has("WEBGL_multisampled_render_to_texture")===!0&&H.__useRenderToTexture!==!1}function R(x){let H=g.render.frame;t.get(x)!==H&&(t.set(x,H),x.update())}function RA(x,H){let y=x.colorSpace,DA=x.format,gA=x.type;return x.isCompressedTexture===!0||x.isVideoTexture===!0||y!==ww&&y!==XP&&(oB.getTransfer(y)===rB?(DA!==eP||gA!==JP)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",y)),H}function zA(x){return typeof HTMLImageElement<"u"&&x instanceof HTMLImageElement?(C.width=x.naturalWidth||x.width,C.height=x.naturalHeight||x.height):typeof VideoFrame<"u"&&x instanceof VideoFrame?(C.width=x.displayWidth,C.height=x.displayHeight):(C.width=x.width,C.height=x.height),C}this.allocateTextureUnit=V,this.resetTextureUnits=O,this.setTexture2D=PA,this.setTexture2DArray=T,this.setTexture3D=N,this.setTextureCube=G,this.rebindTextures=iA,this.setupRenderTarget=u,this.updateRenderTargetMipmap=QA,this.updateMultisampleRenderTarget=wA,this.setupDepthRenderbuffer=_,this.setupFrameBufferTexture=eA,this.useMultisampledRTT=TA}function Ah(w,A){function B(P,Q=XP){let D,g=oB.getTransfer(Q);if(P===JP)return w.UNSIGNED_BYTE;if(P===je)return w.UNSIGNED_SHORT_4_4_4_4;if(P===Re)return w.UNSIGNED_SHORT_5_5_5_1;if(P===Ho)return w.UNSIGNED_INT_5_9_9_9_REV;if(P===To)return w.UNSIGNED_INT_10F_11F_11F_REV;if(P===ao)return w.BYTE;if(P===fo)return w.SHORT;if(P===qw)return w.UNSIGNED_SHORT;if(P===le)return w.INT;if(P===aQ)return w.UNSIGNED_INT;if(P===rP)return w.FLOAT;if(P===_w)return w.HALF_FLOAT;if(P===Uo)return w.ALPHA;if(P===lo)return w.RGB;if(P===eP)return w.RGBA;if(P===pw)return w.DEPTH_COMPONENT;if(P===AD)return w.DEPTH_STENCIL;if(P===ue)return w.RED;if(P===Fg)return w.RED_INTEGER;if(P===jo)return w.RG;if(P===xe)return w.RG_INTEGER;if(P===ze)return w.RGBA_INTEGER;if(P===Mg||P===ag||P===fg||P===Hg)if(g===rB)if(D=A.get("WEBGL_compressed_texture_s3tc_srgb"),D!==null){if(P===Mg)return D.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(P===ag)return D.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(P===fg)return D.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(P===Hg)return D.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(D=A.get("WEBGL_compressed_texture_s3tc"),D!==null){if(P===Mg)return D.COMPRESSED_RGB_S3TC_DXT1_EXT;if(P===ag)return D.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(P===fg)return D.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(P===Hg)return D.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(P===ke||P===de||P===pe||P===ve)if(D=A.get("WEBGL_compressed_texture_pvrtc"),D!==null){if(P===ke)return D.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(P===de)return D.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(P===pe)return D.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(P===ve)return D.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(P===Ye||P===Ge||P===Ne)if(D=A.get("WEBGL_compressed_texture_etc"),D!==null){if(P===Ye||P===Ge)return g===rB?D.COMPRESSED_SRGB8_ETC2:D.COMPRESSED_RGB8_ETC2;if(P===Ne)return g===rB?D.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:D.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(P===Se||P===Oe||P===Le||P===ye||P===We||P===me||P===be||P===Ke||P===Je||P===Xe||P===Ve||P===Ze||P===qe||P===_e)if(D=A.get("WEBGL_compressed_texture_astc"),D!==null){if(P===Se)return g===rB?D.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:D.COMPRESSED_RGBA_ASTC_4x4_KHR;if(P===Oe)return g===rB?D.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:D.COMPRESSED_RGBA_ASTC_5x4_KHR;if(P===Le)return g===rB?D.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:D.COMPRESSED_RGBA_ASTC_5x5_KHR;if(P===ye)return g===rB?D.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:D.COMPRESSED_RGBA_ASTC_6x5_KHR;if(P===We)return g===rB?D.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:D.COMPRESSED_RGBA_ASTC_6x6_KHR;if(P===me)return g===rB?D.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:D.COMPRESSED_RGBA_ASTC_8x5_KHR;if(P===be)return g===rB?D.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:D.COMPRESSED_RGBA_ASTC_8x6_KHR;if(P===Ke)return g===rB?D.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:D.COMPRESSED_RGBA_ASTC_8x8_KHR;if(P===Je)return g===rB?D.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:D.COMPRESSED_RGBA_ASTC_10x5_KHR;if(P===Xe)return g===rB?D.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:D.COMPRESSED_RGBA_ASTC_10x6_KHR;if(P===Ve)return g===rB?D.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:D.COMPRESSED_RGBA_ASTC_10x8_KHR;if(P===Ze)return g===rB?D.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:D.COMPRESSED_RGBA_ASTC_10x10_KHR;if(P===qe)return g===rB?D.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:D.COMPRESSED_RGBA_ASTC_12x10_KHR;if(P===_e)return g===rB?D.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:D.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(P===$e||P===AC||P===BC)if(D=A.get("EXT_texture_compression_bptc"),D!==null){if(P===$e)return g===rB?D.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:D.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(P===AC)return D.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(P===BC)return D.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(P===PC||P===QC||P===wC||P===DC)if(D=A.get("EXT_texture_compression_rgtc"),D!==null){if(P===PC)return D.COMPRESSED_RED_RGTC1_EXT;if(P===QC)return D.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(P===wC)return D.COMPRESSED_RED_GREEN_RGTC2_EXT;if(P===DC)return D.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return P===$w?w.UNSIGNED_INT_24_8:w[P]!==void 0?w[P]:null}return{convert:B}}var Q4=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,w4=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Pi=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(A,B){if(this.texture===null){let P=new ZD(A.texture);(A.depthNear!==B.depthNear||A.depthFar!==B.depthFar)&&(this.depthNear=A.depthNear,this.depthFar=A.depthFar),this.texture=P}}getMesh(A){if(this.texture!==null&&this.mesh===null){let B=A.cameras[0].viewport,P=new CP({vertexShader:Q4,fragmentShader:w4,uniforms:{depthColor:{value:this.texture},depthWidth:{value:B.z},depthHeight:{value:B.w}}});this.mesh=new zB(new Jw(20,20),P)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Qi=class extends dP{constructor(A,B){super();let P=this,Q=null,D=1,g=null,E="local-floor",e=1,C=null,t=null,o=null,s=null,n=null,i=null,I=typeof XRWebGLBinding<"u",h=new Pi,c={},r=B.getContextAttributes(),F=null,M=null,j=[],U=[],d=new HA,p=null,f=new SB;f.viewport=new nB;let a=new SB;a.viewport=new nB;let k=[f,a],O=new ne,V=null,Z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(b){let W=j[b];return W===void 0&&(W=new Lw,j[b]=W),W.getTargetRaySpace()},this.getControllerGrip=function(b){let W=j[b];return W===void 0&&(W=new Lw,j[b]=W),W.getGripSpace()},this.getHand=function(b){let W=j[b];return W===void 0&&(W=new Lw,j[b]=W),W.getHandSpace()};function PA(b){let W=U.indexOf(b.inputSource);if(W===-1)return;let eA=j[W];eA!==void 0&&(eA.update(b.inputSource,b.frame,C||g),eA.dispatchEvent({type:b.type,data:b.inputSource}))}function T(){Q.removeEventListener("select",PA),Q.removeEventListener("selectstart",PA),Q.removeEventListener("selectend",PA),Q.removeEventListener("squeeze",PA),Q.removeEventListener("squeezestart",PA),Q.removeEventListener("squeezeend",PA),Q.removeEventListener("end",T),Q.removeEventListener("inputsourceschange",N);for(let b=0;b<j.length;b++){let W=U[b];W!==null&&(U[b]=null,j[b].disconnect(W))}V=null,Z=null,h.reset();for(let b in c)delete c[b];A.setRenderTarget(F),n=null,s=null,o=null,Q=null,M=null,IA.stop(),P.isPresenting=!1,A.setPixelRatio(p),A.setSize(d.width,d.height,!1),P.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(b){D=b,P.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(b){E=b,P.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return C||g},this.setReferenceSpace=function(b){C=b},this.getBaseLayer=function(){return s!==null?s:n},this.getBinding=function(){return o===null&&I&&(o=new XRWebGLBinding(Q,B)),o},this.getFrame=function(){return i},this.getSession=function(){return Q},this.setSession=async function(b){if(Q=b,Q!==null){if(F=A.getRenderTarget(),Q.addEventListener("select",PA),Q.addEventListener("selectstart",PA),Q.addEventListener("selectend",PA),Q.addEventListener("squeeze",PA),Q.addEventListener("squeezestart",PA),Q.addEventListener("squeezeend",PA),Q.addEventListener("end",T),Q.addEventListener("inputsourceschange",N),r.xrCompatible!==!0&&await B.makeXRCompatible(),p=A.getPixelRatio(),A.getSize(d),I&&"createProjectionLayer"in XRWebGLBinding.prototype){let eA=null,aA=null,v=null;r.depth&&(v=r.stencil?B.DEPTH24_STENCIL8:B.DEPTH_COMPONENT24,eA=r.stencil?AD:pw,aA=r.stencil?$w:aQ);let _={colorFormat:B.RGBA8,depthFormat:v,scaleFactor:D};o=this.getBinding(),s=o.createProjectionLayer(_),Q.updateRenderState({layers:[s]}),A.setPixelRatio(1),A.setSize(s.textureWidth,s.textureHeight,!1),M=new pP(s.textureWidth,s.textureHeight,{format:eP,type:JP,depthTexture:new VD(s.textureWidth,s.textureHeight,aA,void 0,void 0,void 0,void 0,void 0,void 0,eA),stencilBuffer:r.stencil,colorSpace:A.outputColorSpace,samples:r.antialias?4:0,resolveDepthBuffer:s.ignoreDepthValues===!1,resolveStencilBuffer:s.ignoreDepthValues===!1})}else{let eA={antialias:r.antialias,alpha:!0,depth:r.depth,stencil:r.stencil,framebufferScaleFactor:D};n=new XRWebGLLayer(Q,B,eA),Q.updateRenderState({baseLayer:n}),A.setPixelRatio(1),A.setSize(n.framebufferWidth,n.framebufferHeight,!1),M=new pP(n.framebufferWidth,n.framebufferHeight,{format:eP,type:JP,colorSpace:A.outputColorSpace,stencilBuffer:r.stencil,resolveDepthBuffer:n.ignoreDepthValues===!1,resolveStencilBuffer:n.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(e),C=null,g=await Q.requestReferenceSpace(E),IA.setContext(Q),IA.start(),P.isPresenting=!0,P.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(Q!==null)return Q.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function N(b){for(let W=0;W<b.removed.length;W++){let eA=b.removed[W],aA=U.indexOf(eA);aA>=0&&(U[aA]=null,j[aA].disconnect(eA))}for(let W=0;W<b.added.length;W++){let eA=b.added[W],aA=U.indexOf(eA);if(aA===-1){for(let _=0;_<j.length;_++)if(_>=U.length){U.push(eA),aA=_;break}else if(U[_]===null){U[_]=eA,aA=_;break}if(aA===-1)break}let v=j[aA];v&&v.connect(eA)}}let G=new Y,l=new Y;function m(b,W,eA){G.setFromMatrixPosition(W.matrixWorld),l.setFromMatrixPosition(eA.matrixWorld);let aA=G.distanceTo(l),v=W.projectionMatrix.elements,_=eA.projectionMatrix.elements,iA=v[14]/(v[10]-1),u=v[14]/(v[10]+1),QA=(v[9]+1)/v[5],J=(v[9]-1)/v[5],$=(v[8]-1)/v[0],wA=(_[8]+1)/_[0],rA=iA*$,TA=iA*wA,R=aA/(-$+wA),RA=R*-$;if(W.matrixWorld.decompose(b.position,b.quaternion,b.scale),b.translateX(RA),b.translateZ(R),b.matrixWorld.compose(b.position,b.quaternion,b.scale),b.matrixWorldInverse.copy(b.matrixWorld).invert(),v[10]===-1)b.projectionMatrix.copy(W.projectionMatrix),b.projectionMatrixInverse.copy(W.projectionMatrixInverse);else{let zA=iA+R,x=u+R,H=rA-RA,y=TA+(aA-RA),DA=QA*u/x*zA,gA=J*u/x*zA;b.projectionMatrix.makePerspective(H,y,DA,gA,zA,x),b.projectionMatrixInverse.copy(b.projectionMatrix).invert()}}function BA(b,W){W===null?b.matrixWorld.copy(b.matrix):b.matrixWorld.multiplyMatrices(W.matrixWorld,b.matrix),b.matrixWorldInverse.copy(b.matrixWorld).invert()}this.updateCamera=function(b){if(Q===null)return;let W=b.near,eA=b.far;h.texture!==null&&(h.depthNear>0&&(W=h.depthNear),h.depthFar>0&&(eA=h.depthFar)),O.near=a.near=f.near=W,O.far=a.far=f.far=eA,(V!==O.near||Z!==O.far)&&(Q.updateRenderState({depthNear:O.near,depthFar:O.far}),V=O.near,Z=O.far),O.layers.mask=b.layers.mask|6,f.layers.mask=O.layers.mask&3,a.layers.mask=O.layers.mask&5;let aA=b.parent,v=O.cameras;BA(O,aA);for(let _=0;_<v.length;_++)BA(v[_],aA);v.length===2?m(O,f,a):O.projectionMatrix.copy(f.projectionMatrix),X(b,O,aA)};function X(b,W,eA){eA===null?b.matrix.copy(W.matrixWorld):(b.matrix.copy(eA.matrixWorld),b.matrix.invert(),b.matrix.multiply(W.matrixWorld)),b.matrix.decompose(b.position,b.quaternion,b.scale),b.updateMatrixWorld(!0),b.projectionMatrix.copy(W.projectionMatrix),b.projectionMatrixInverse.copy(W.projectionMatrixInverse),b.isPerspectiveCamera&&(b.fov=Yw*2*Math.atan(1/b.projectionMatrix.elements[5]),b.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(s===null&&n===null))return e},this.setFoveation=function(b){e=b,s!==null&&(s.fixedFoveation=b),n!==null&&n.fixedFoveation!==void 0&&(n.fixedFoveation=b)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(b){return c[b]};let nA=null;function hA(b,W){if(t=W.getViewerPose(C||g),i=W,t!==null){let eA=t.views;n!==null&&(A.setRenderTargetFramebuffer(M,n.framebuffer),A.setRenderTarget(M));let aA=!1;eA.length!==O.cameras.length&&(O.cameras.length=0,aA=!0);for(let u=0;u<eA.length;u++){let QA=eA[u],J=null;if(n!==null)J=n.getViewport(QA);else{let wA=o.getViewSubImage(s,QA);J=wA.viewport,u===0&&(A.setRenderTargetTextures(M,wA.colorTexture,wA.depthStencilTexture),A.setRenderTarget(M))}let $=k[u];$===void 0&&($=new SB,$.layers.enable(u),$.viewport=new nB,k[u]=$),$.matrix.fromArray(QA.transform.matrix),$.matrix.decompose($.position,$.quaternion,$.scale),$.projectionMatrix.fromArray(QA.projectionMatrix),$.projectionMatrixInverse.copy($.projectionMatrix).invert(),$.viewport.set(J.x,J.y,J.width,J.height),u===0&&(O.matrix.copy($.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),aA===!0&&O.cameras.push($)}let v=Q.enabledFeatures;if(v&&v.includes("depth-sensing")&&Q.depthUsage=="gpu-optimized"&&I){o=P.getBinding();let u=o.getDepthInformation(eA[0]);u&&u.isValid&&u.texture&&h.init(u,Q.renderState)}if(v&&v.includes("camera-access")&&I){A.state.unbindTexture(),o=P.getBinding();for(let u=0;u<eA.length;u++){let QA=eA[u].camera;if(QA){let J=c[QA];J||(J=new ZD,c[QA]=J);let $=o.getCameraImage(QA);J.sourceTexture=$}}}}for(let eA=0;eA<j.length;eA++){let aA=U[eA],v=j[eA];aA!==null&&v!==void 0&&v.update(aA,W,C||g)}nA&&nA(b,W),W.detectedPlanes&&P.dispatchEvent({type:"planesdetected",data:W}),i=null}let IA=new Vc;IA.setAnimationLoop(hA),this.setAnimationLoop=function(b){nA=b},this.dispose=function(){}}},QD=new TP,D4=new ZA;function g4(w,A){function B(h,c){h.matrixAutoUpdate===!0&&h.updateMatrix(),c.value.copy(h.matrix)}function P(h,c){c.color.getRGB(h.fogColor.value,Gn(w)),c.isFog?(h.fogNear.value=c.near,h.fogFar.value=c.far):c.isFogExp2&&(h.fogDensity.value=c.density)}function Q(h,c,r,F,M){c.isMeshBasicMaterial||c.isMeshLambertMaterial?D(h,c):c.isMeshToonMaterial?(D(h,c),o(h,c)):c.isMeshPhongMaterial?(D(h,c),t(h,c)):c.isMeshStandardMaterial?(D(h,c),s(h,c),c.isMeshPhysicalMaterial&&n(h,c,M)):c.isMeshMatcapMaterial?(D(h,c),i(h,c)):c.isMeshDepthMaterial?D(h,c):c.isMeshDistanceMaterial?(D(h,c),I(h,c)):c.isMeshNormalMaterial?D(h,c):c.isLineBasicMaterial?(g(h,c),c.isLineDashedMaterial&&E(h,c)):c.isPointsMaterial?e(h,c,r,F):c.isSpriteMaterial?C(h,c):c.isShadowMaterial?(h.color.value.copy(c.color),h.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}function D(h,c){h.opacity.value=c.opacity,c.color&&h.diffuse.value.copy(c.color),c.emissive&&h.emissive.value.copy(c.emissive).multiplyScalar(c.emissiveIntensity),c.map&&(h.map.value=c.map,B(c.map,h.mapTransform)),c.alphaMap&&(h.alphaMap.value=c.alphaMap,B(c.alphaMap,h.alphaMapTransform)),c.bumpMap&&(h.bumpMap.value=c.bumpMap,B(c.bumpMap,h.bumpMapTransform),h.bumpScale.value=c.bumpScale,c.side===tP&&(h.bumpScale.value*=-1)),c.normalMap&&(h.normalMap.value=c.normalMap,B(c.normalMap,h.normalMapTransform),h.normalScale.value.copy(c.normalScale),c.side===tP&&h.normalScale.value.negate()),c.displacementMap&&(h.displacementMap.value=c.displacementMap,B(c.displacementMap,h.displacementMapTransform),h.displacementScale.value=c.displacementScale,h.displacementBias.value=c.displacementBias),c.emissiveMap&&(h.emissiveMap.value=c.emissiveMap,B(c.emissiveMap,h.emissiveMapTransform)),c.specularMap&&(h.specularMap.value=c.specularMap,B(c.specularMap,h.specularMapTransform)),c.alphaTest>0&&(h.alphaTest.value=c.alphaTest);let r=A.get(c),F=r.envMap,M=r.envMapRotation;F&&(h.envMap.value=F,QD.copy(M),QD.x*=-1,QD.y*=-1,QD.z*=-1,F.isCubeTexture&&F.isRenderTargetTexture===!1&&(QD.y*=-1,QD.z*=-1),h.envMapRotation.value.setFromMatrix4(D4.makeRotationFromEuler(QD)),h.flipEnvMap.value=F.isCubeTexture&&F.isRenderTargetTexture===!1?-1:1,h.reflectivity.value=c.reflectivity,h.ior.value=c.ior,h.refractionRatio.value=c.refractionRatio),c.lightMap&&(h.lightMap.value=c.lightMap,h.lightMapIntensity.value=c.lightMapIntensity,B(c.lightMap,h.lightMapTransform)),c.aoMap&&(h.aoMap.value=c.aoMap,h.aoMapIntensity.value=c.aoMapIntensity,B(c.aoMap,h.aoMapTransform))}function g(h,c){h.diffuse.value.copy(c.color),h.opacity.value=c.opacity,c.map&&(h.map.value=c.map,B(c.map,h.mapTransform))}function E(h,c){h.dashSize.value=c.dashSize,h.totalSize.value=c.dashSize+c.gapSize,h.scale.value=c.scale}function e(h,c,r,F){h.diffuse.value.copy(c.color),h.opacity.value=c.opacity,h.size.value=c.size*r,h.scale.value=F*.5,c.map&&(h.map.value=c.map,B(c.map,h.uvTransform)),c.alphaMap&&(h.alphaMap.value=c.alphaMap,B(c.alphaMap,h.alphaMapTransform)),c.alphaTest>0&&(h.alphaTest.value=c.alphaTest)}function C(h,c){h.diffuse.value.copy(c.color),h.opacity.value=c.opacity,h.rotation.value=c.rotation,c.map&&(h.map.value=c.map,B(c.map,h.mapTransform)),c.alphaMap&&(h.alphaMap.value=c.alphaMap,B(c.alphaMap,h.alphaMapTransform)),c.alphaTest>0&&(h.alphaTest.value=c.alphaTest)}function t(h,c){h.specular.value.copy(c.specular),h.shininess.value=Math.max(c.shininess,1e-4)}function o(h,c){c.gradientMap&&(h.gradientMap.value=c.gradientMap)}function s(h,c){h.metalness.value=c.metalness,c.metalnessMap&&(h.metalnessMap.value=c.metalnessMap,B(c.metalnessMap,h.metalnessMapTransform)),h.roughness.value=c.roughness,c.roughnessMap&&(h.roughnessMap.value=c.roughnessMap,B(c.roughnessMap,h.roughnessMapTransform)),c.envMap&&(h.envMapIntensity.value=c.envMapIntensity)}function n(h,c,r){h.ior.value=c.ior,c.sheen>0&&(h.sheenColor.value.copy(c.sheenColor).multiplyScalar(c.sheen),h.sheenRoughness.value=c.sheenRoughness,c.sheenColorMap&&(h.sheenColorMap.value=c.sheenColorMap,B(c.sheenColorMap,h.sheenColorMapTransform)),c.sheenRoughnessMap&&(h.sheenRoughnessMap.value=c.sheenRoughnessMap,B(c.sheenRoughnessMap,h.sheenRoughnessMapTransform))),c.clearcoat>0&&(h.clearcoat.value=c.clearcoat,h.clearcoatRoughness.value=c.clearcoatRoughness,c.clearcoatMap&&(h.clearcoatMap.value=c.clearcoatMap,B(c.clearcoatMap,h.clearcoatMapTransform)),c.clearcoatRoughnessMap&&(h.clearcoatRoughnessMap.value=c.clearcoatRoughnessMap,B(c.clearcoatRoughnessMap,h.clearcoatRoughnessMapTransform)),c.clearcoatNormalMap&&(h.clearcoatNormalMap.value=c.clearcoatNormalMap,B(c.clearcoatNormalMap,h.clearcoatNormalMapTransform),h.clearcoatNormalScale.value.copy(c.clearcoatNormalScale),c.side===tP&&h.clearcoatNormalScale.value.negate())),c.dispersion>0&&(h.dispersion.value=c.dispersion),c.iridescence>0&&(h.iridescence.value=c.iridescence,h.iridescenceIOR.value=c.iridescenceIOR,h.iridescenceThicknessMinimum.value=c.iridescenceThicknessRange[0],h.iridescenceThicknessMaximum.value=c.iridescenceThicknessRange[1],c.iridescenceMap&&(h.iridescenceMap.value=c.iridescenceMap,B(c.iridescenceMap,h.iridescenceMapTransform)),c.iridescenceThicknessMap&&(h.iridescenceThicknessMap.value=c.iridescenceThicknessMap,B(c.iridescenceThicknessMap,h.iridescenceThicknessMapTransform))),c.transmission>0&&(h.transmission.value=c.transmission,h.transmissionSamplerMap.value=r.texture,h.transmissionSamplerSize.value.set(r.width,r.height),c.transmissionMap&&(h.transmissionMap.value=c.transmissionMap,B(c.transmissionMap,h.transmissionMapTransform)),h.thickness.value=c.thickness,c.thicknessMap&&(h.thicknessMap.value=c.thicknessMap,B(c.thicknessMap,h.thicknessMapTransform)),h.attenuationDistance.value=c.attenuationDistance,h.attenuationColor.value.copy(c.attenuationColor)),c.anisotropy>0&&(h.anisotropyVector.value.set(c.anisotropy*Math.cos(c.anisotropyRotation),c.anisotropy*Math.sin(c.anisotropyRotation)),c.anisotropyMap&&(h.anisotropyMap.value=c.anisotropyMap,B(c.anisotropyMap,h.anisotropyMapTransform))),h.specularIntensity.value=c.specularIntensity,h.specularColor.value.copy(c.specularColor),c.specularColorMap&&(h.specularColorMap.value=c.specularColorMap,B(c.specularColorMap,h.specularColorMapTransform)),c.specularIntensityMap&&(h.specularIntensityMap.value=c.specularIntensityMap,B(c.specularIntensityMap,h.specularIntensityMapTransform))}function i(h,c){c.matcap&&(h.matcap.value=c.matcap)}function I(h,c){let r=A.get(c).light;h.referencePosition.value.setFromMatrixPosition(r.matrixWorld),h.nearDistance.value=r.shadow.camera.near,h.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:P,refreshMaterialUniforms:Q}}function E4(w,A,B,P){let Q={},D={},g=[],E=w.getParameter(w.MAX_UNIFORM_BUFFER_BINDINGS);function e(r,F){let M=F.program;P.uniformBlockBinding(r,M)}function C(r,F){let M=Q[r.id];M===void 0&&(i(r),M=t(r),Q[r.id]=M,r.addEventListener("dispose",h));let j=F.program;P.updateUBOMapping(r,j);let U=A.render.frame;D[r.id]!==U&&(s(r),D[r.id]=U)}function t(r){let F=o();r.__bindingPointIndex=F;let M=w.createBuffer(),j=r.__size,U=r.usage;return w.bindBuffer(w.UNIFORM_BUFFER,M),w.bufferData(w.UNIFORM_BUFFER,j,U),w.bindBuffer(w.UNIFORM_BUFFER,null),w.bindBufferBase(w.UNIFORM_BUFFER,F,M),M}function o(){for(let r=0;r<E;r++)if(g.indexOf(r)===-1)return g.push(r),r;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function s(r){let F=Q[r.id],M=r.uniforms,j=r.__cache;w.bindBuffer(w.UNIFORM_BUFFER,F);for(let U=0,d=M.length;U<d;U++){let p=Array.isArray(M[U])?M[U]:[M[U]];for(let f=0,a=p.length;f<a;f++){let k=p[f];if(n(k,U,f,j)===!0){let O=k.__offset,V=Array.isArray(k.value)?k.value:[k.value],Z=0;for(let PA=0;PA<V.length;PA++){let T=V[PA],N=I(T);typeof T=="number"||typeof T=="boolean"?(k.__data[0]=T,w.bufferSubData(w.UNIFORM_BUFFER,O+Z,k.__data)):T.isMatrix3?(k.__data[0]=T.elements[0],k.__data[1]=T.elements[1],k.__data[2]=T.elements[2],k.__data[3]=0,k.__data[4]=T.elements[3],k.__data[5]=T.elements[4],k.__data[6]=T.elements[5],k.__data[7]=0,k.__data[8]=T.elements[6],k.__data[9]=T.elements[7],k.__data[10]=T.elements[8],k.__data[11]=0):(T.toArray(k.__data,Z),Z+=N.storage/Float32Array.BYTES_PER_ELEMENT)}w.bufferSubData(w.UNIFORM_BUFFER,O,k.__data)}}}w.bindBuffer(w.UNIFORM_BUFFER,null)}function n(r,F,M,j){let U=r.value,d=F+"_"+M;if(j[d]===void 0)return typeof U=="number"||typeof U=="boolean"?j[d]=U:j[d]=U.clone(),!0;{let p=j[d];if(typeof U=="number"||typeof U=="boolean"){if(p!==U)return j[d]=U,!0}else if(p.equals(U)===!1)return p.copy(U),!0}return!1}function i(r){let F=r.uniforms,M=0,j=16;for(let d=0,p=F.length;d<p;d++){let f=Array.isArray(F[d])?F[d]:[F[d]];for(let a=0,k=f.length;a<k;a++){let O=f[a],V=Array.isArray(O.value)?O.value:[O.value];for(let Z=0,PA=V.length;Z<PA;Z++){let T=V[Z],N=I(T),G=M%j,l=G%N.boundary,m=G+l;M+=l,m!==0&&j-m<N.storage&&(M+=j-m),O.__data=new Float32Array(N.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=M,M+=N.storage}}}let U=M%j;return U>0&&(M+=j-U),r.__size=M,r.__cache={},this}function I(r){let F={boundary:0,storage:0};return typeof r=="number"||typeof r=="boolean"?(F.boundary=4,F.storage=4):r.isVector2?(F.boundary=8,F.storage=8):r.isVector3||r.isColor?(F.boundary=16,F.storage=12):r.isVector4?(F.boundary=16,F.storage=16):r.isMatrix3?(F.boundary=48,F.storage=48):r.isMatrix4?(F.boundary=64,F.storage=64):r.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",r),F}function h(r){let F=r.target;F.removeEventListener("dispose",h);let M=g.indexOf(F.__bindingPointIndex);g.splice(M,1),w.deleteBuffer(Q[F.id]),delete Q[F.id],delete D[F.id]}function c(){for(let r in Q)w.deleteBuffer(Q[r]);g=[],Q={},D={}}return{bind:e,update:C,dispose:c}}var wi=class{constructor(A={}){let{canvas:B=Yn(),context:P=null,depth:Q=!0,stencil:D=!1,alpha:g=!1,antialias:E=!1,premultipliedAlpha:e=!0,preserveDrawingBuffer:C=!1,powerPreference:t="default",failIfMajorPerformanceCaveat:o=!1,reversedDepthBuffer:s=!1}=A;this.isWebGLRenderer=!0;let n;if(P!==null){if(typeof WebGLRenderingContext<"u"&&P instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");n=P.getContextAttributes().alpha}else n=g;let i=new Uint32Array(4),I=new Int32Array(4),h=null,c=null,r=[],F=[];this.domElement=B,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=FQ,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,j=!1;this._outputColorSpace=BP;let U=0,d=0,p=null,f=-1,a=null,k=new nB,O=new nB,V=null,Z=new YA(0),PA=0,T=B.width,N=B.height,G=1,l=null,m=null,BA=new nB(0,0,T,N),X=new nB(0,0,T,N),nA=!1,hA=new YQ,IA=!1,b=!1,W=new ZA,eA=new Y,aA=new nB,v={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},_=!1;function iA(){return p===null?G:1}let u=P;function QA(z,q){return B.getContext(z,q)}try{let z={alpha:!0,depth:Q,stencil:D,antialias:E,premultipliedAlpha:e,preserveDrawingBuffer:C,powerPreference:t,failIfMajorPerformanceCaveat:o};if("setAttribute"in B&&B.setAttribute("data-engine",`three.js r${"180"}`),B.addEventListener("webglcontextlost",jA,!1),B.addEventListener("webglcontextrestored",vA,!1),B.addEventListener("webglcontextcreationerror",UA,!1),u===null){let q="webgl2";if(u=QA(q,z),u===null)throw QA(q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(z){throw console.error("THREE.WebGLRenderer: "+z.message),z}let J,$,wA,rA,TA,R,RA,zA,x,H,y,DA,gA,EA,kA,CA,lA,pA,FA,xA,NA,K,sA,cA;function L(){J=new U0(u),J.init(),K=new Ah(u,J),$=new r0(u,J,A,K),wA=new B4(u,J),$.reversedDepthBuffer&&s&&wA.buffers.depth.setReversed(!0),rA=new R0(u),TA=new yf,R=new P4(u,J,wA,TA,$,K,rA),RA=new M0(M),zA=new T0(M),x=new pF(u),sA=new h0(u,x),H=new l0(u,x,rA,sA),y=new x0(u,H,x,rA),FA=new u0(u,$,R),CA=new F0(TA),DA=new Lf(M,RA,zA,J,$,sA,CA),gA=new g4(M,TA),EA=new mf,kA=new Zf(J),pA=new c0(M,RA,zA,wA,y,n,e),lA=new $f(M,y,$),cA=new E4(u,rA,$,wA),xA=new I0(u,J,rA),NA=new j0(u,J,rA),rA.programs=DA.programs,M.capabilities=$,M.extensions=J,M.properties=TA,M.renderLists=EA,M.shadowMap=lA,M.state=wA,M.info=rA}L();let fA=new Qi(M,u);this.xr=fA,this.getContext=function(){return u},this.getContextAttributes=function(){return u.getContextAttributes()},this.forceContextLoss=function(){let z=J.get("WEBGL_lose_context");z&&z.loseContext()},this.forceContextRestore=function(){let z=J.get("WEBGL_lose_context");z&&z.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(z){z!==void 0&&(G=z,this.setSize(T,N,!1))},this.getSize=function(z){return z.set(T,N)},this.setSize=function(z,q,tA=!0){if(fA.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}T=z,N=q,B.width=Math.floor(z*G),B.height=Math.floor(q*G),tA===!0&&(B.style.width=z+"px",B.style.height=q+"px"),this.setViewport(0,0,z,q)},this.getDrawingBufferSize=function(z){return z.set(T*G,N*G).floor()},this.setDrawingBufferSize=function(z,q,tA){T=z,N=q,G=tA,B.width=Math.floor(z*tA),B.height=Math.floor(q*tA),this.setViewport(0,0,z,q)},this.getCurrentViewport=function(z){return z.copy(k)},this.getViewport=function(z){return z.copy(BA)},this.setViewport=function(z,q,tA,oA){z.isVector4?BA.set(z.x,z.y,z.z,z.w):BA.set(z,q,tA,oA),wA.viewport(k.copy(BA).multiplyScalar(G).round())},this.getScissor=function(z){return z.copy(X)},this.setScissor=function(z,q,tA,oA){z.isVector4?X.set(z.x,z.y,z.z,z.w):X.set(z,q,tA,oA),wA.scissor(O.copy(X).multiplyScalar(G).round())},this.getScissorTest=function(){return nA},this.setScissorTest=function(z){wA.setScissorTest(nA=z)},this.setOpaqueSort=function(z){l=z},this.setTransparentSort=function(z){m=z},this.getClearColor=function(z){return z.copy(pA.getClearColor())},this.setClearColor=function(){pA.setClearColor(...arguments)},this.getClearAlpha=function(){return pA.getClearAlpha()},this.setClearAlpha=function(){pA.setClearAlpha(...arguments)},this.clear=function(z=!0,q=!0,tA=!0){let oA=0;if(z){let AA=!1;if(p!==null){let uA=p.texture.format;AA=uA===ze||uA===xe||uA===Fg}if(AA){let uA=p.texture.type,SA=uA===JP||uA===aQ||uA===qw||uA===$w||uA===je||uA===Re,bA=pA.getClearColor(),mA=pA.getClearAlpha(),qA=bA.r,BB=bA.g,KA=bA.b;SA?(i[0]=qA,i[1]=BB,i[2]=KA,i[3]=mA,u.clearBufferuiv(u.COLOR,0,i)):(I[0]=qA,I[1]=BB,I[2]=KA,I[3]=mA,u.clearBufferiv(u.COLOR,0,I))}else oA|=u.COLOR_BUFFER_BIT}q&&(oA|=u.DEPTH_BUFFER_BIT),tA&&(oA|=u.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),u.clear(oA)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){B.removeEventListener("webglcontextlost",jA,!1),B.removeEventListener("webglcontextrestored",vA,!1),B.removeEventListener("webglcontextcreationerror",UA,!1),pA.dispose(),EA.dispose(),kA.dispose(),TA.dispose(),RA.dispose(),zA.dispose(),y.dispose(),sA.dispose(),cA.dispose(),DA.dispose(),fA.dispose(),fA.removeEventListener("sessionstart",LP),fA.removeEventListener("sessionend",IC),ZP.stop()};function jA(z){z.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),j=!0}function vA(){console.log("THREE.WebGLRenderer: Context Restored."),j=!1;let z=rA.autoReset,q=lA.enabled,tA=lA.autoUpdate,oA=lA.needsUpdate,AA=lA.type;L(),rA.autoReset=z,lA.enabled=q,lA.autoUpdate=tA,lA.needsUpdate=oA,lA.type=AA}function UA(z){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",z.statusMessage)}function MA(z){let q=z.target;q.removeEventListener("dispose",MA),OA(q)}function OA(z){VA(z),TA.remove(z)}function VA(z){let q=TA.get(z).programs;q!==void 0&&(q.forEach(function(tA){DA.releaseProgram(tA)}),z.isShaderMaterial&&DA.releaseShaderCache(z))}this.renderBufferDirect=function(z,q,tA,oA,AA,uA){q===null&&(q=v);let SA=AA.isMesh&&AA.matrixWorld.determinant()<0,bA=mo(z,q,tA,oA,AA);wA.setMaterial(oA,SA);let mA=tA.index,qA=1;if(oA.wireframe===!0){if(mA=H.getWireframeAttribute(tA),mA===void 0)return;qA=2}let BB=tA.drawRange,KA=tA.attributes.position,tB=BB.start*qA,MB=(BB.start+BB.count)*qA;uA!==null&&(tB=Math.max(tB,uA.start*qA),MB=Math.min(MB,(uA.start+uA.count)*qA)),mA!==null?(tB=Math.max(tB,0),MB=Math.min(MB,mA.count)):KA!=null&&(tB=Math.max(tB,0),MB=Math.min(MB,KA.count));let dB=MB-tB;if(dB<0||dB===1/0)return;sA.setup(AA,oA,bA,tA,mA);let UB,HB=xA;if(mA!==null&&(UB=x.get(mA),HB=NA,HB.setIndex(UB)),AA.isMesh)oA.wireframe===!0?(wA.setLineWidth(oA.wireframeLinewidth*iA()),HB.setMode(u.LINES)):HB.setMode(u.TRIANGLES);else if(AA.isLine){let JA=oA.linewidth;JA===void 0&&(JA=1),wA.setLineWidth(JA*iA()),AA.isLineSegments?HB.setMode(u.LINES):AA.isLineLoop?HB.setMode(u.LINE_LOOP):HB.setMode(u.LINE_STRIP)}else AA.isPoints?HB.setMode(u.POINTS):AA.isSprite&&HB.setMode(u.TRIANGLES);if(AA.isBatchedMesh)if(AA._multiDrawInstances!==null)yD("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),HB.renderMultiDrawInstances(AA._multiDrawStarts,AA._multiDrawCounts,AA._multiDrawCount,AA._multiDrawInstances);else if(J.get("WEBGL_multi_draw"))HB.renderMultiDraw(AA._multiDrawStarts,AA._multiDrawCounts,AA._multiDrawCount);else{let JA=AA._multiDrawStarts,jB=AA._multiDrawCounts,iB=AA._multiDrawCount,jP=mA?x.get(mA).bytesPerElement:1,nD=TA.get(oA).currentProgram.getUniforms();for(let RP=0;RP<iB;RP++)nD.setValue(u,"_gl_DrawID",RP),HB.render(JA[RP]/jP,jB[RP])}else if(AA.isInstancedMesh)HB.renderInstances(tB,dB,AA.count);else if(tA.isInstancedBufferGeometry){let JA=tA._maxInstanceCount!==void 0?tA._maxInstanceCount:1/0,jB=Math.min(tA.instanceCount,JA);HB.renderInstances(tB,dB,jB)}else HB.render(tB,dB)};function DB(z,q,tA){z.transparent===!0&&z.side===YP&&z.forceSinglePass===!1?(z.side=tP,z.needsUpdate=!0,Iw(z,q,tA),z.side=cQ,z.needsUpdate=!0,Iw(z,q,tA),z.side=YP):Iw(z,q,tA)}this.compile=function(z,q,tA=null){tA===null&&(tA=z),c=kA.get(tA),c.init(q),F.push(c),tA.traverseVisible(function(AA){AA.isLight&&AA.layers.test(q.layers)&&(c.pushLight(AA),AA.castShadow&&c.pushShadow(AA))}),z!==tA&&z.traverseVisible(function(AA){AA.isLight&&AA.layers.test(q.layers)&&(c.pushLight(AA),AA.castShadow&&c.pushShadow(AA))}),c.setupLights();let oA=new Set;return z.traverse(function(AA){if(!(AA.isMesh||AA.isPoints||AA.isLine||AA.isSprite))return;let uA=AA.material;if(uA)if(Array.isArray(uA))for(let SA=0;SA<uA.length;SA++){let bA=uA[SA];DB(bA,tA,AA),oA.add(bA)}else DB(uA,tA,AA),oA.add(uA)}),c=F.pop(),oA},this.compileAsync=function(z,q,tA=null){let oA=this.compile(z,q,tA);return new Promise(AA=>{function uA(){if(oA.forEach(function(SA){TA.get(SA).currentProgram.isReady()&&oA.delete(SA)}),oA.size===0){AA(z);return}setTimeout(uA,10)}J.get("KHR_parallel_shader_compile")!==null?uA():setTimeout(uA,10)})};let gB=null;function OP(z){gB&&gB(z)}function LP(){ZP.stop()}function IC(){ZP.start()}let ZP=new Vc;ZP.setAnimationLoop(OP),typeof self<"u"&&ZP.setContext(self),this.setAnimationLoop=function(z){gB=z,fA.setAnimationLoop(z),z===null?ZP.stop():ZP.start()},fA.addEventListener("sessionstart",LP),fA.addEventListener("sessionend",IC),this.render=function(z,q){if(q!==void 0&&q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(j===!0)return;if(z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),fA.enabled===!0&&fA.isPresenting===!0&&(fA.cameraAutoUpdate===!0&&fA.updateCamera(q),q=fA.getCamera()),z.isScene===!0&&z.onBeforeRender(M,z,q,p),c=kA.get(z,F.length),c.init(q),F.push(c),W.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),hA.setFromProjectionMatrix(W,HP,q.reversedDepth),b=this.localClippingEnabled,IA=CA.init(this.clippingPlanes,b),h=EA.get(z,r.length),h.init(),r.push(h),fA.enabled===!0&&fA.isPresenting===!0){let uA=M.xr.getDepthSensingMesh();uA!==null&&pg(uA,q,-1/0,M.sortObjects)}pg(z,q,0,M.sortObjects),h.finish(),M.sortObjects===!0&&h.sort(l,m),_=fA.enabled===!1||fA.isPresenting===!1||fA.hasDepthSensing()===!1,_&&pA.addToRenderList(h,z),this.info.render.frame++,IA===!0&&CA.beginShadows();let tA=c.state.shadowsArray;lA.render(tA,z,q),IA===!0&&CA.endShadows(),this.info.autoReset===!0&&this.info.reset();let oA=h.opaque,AA=h.transmissive;if(c.setupLights(),q.isArrayCamera){let uA=q.cameras;if(AA.length>0)for(let SA=0,bA=uA.length;SA<bA;SA++){let mA=uA[SA];nP(oA,AA,z,mA)}_&&pA.render(z);for(let SA=0,bA=uA.length;SA<bA;SA++){let mA=uA[SA];TB(h,z,mA,mA.viewport)}}else AA.length>0&&nP(oA,AA,z,q),_&&pA.render(z),TB(h,z,q);p!==null&&d===0&&(R.updateMultisampleRenderTarget(p),R.updateRenderTargetMipmap(p)),z.isScene===!0&&z.onAfterRender(M,z,q),sA.resetDefaultState(),f=-1,a=null,F.pop(),F.length>0?(c=F[F.length-1],IA===!0&&CA.setGlobalState(M.clippingPlanes,c.state.camera)):c=null,r.pop(),r.length>0?h=r[r.length-1]:h=null};function pg(z,q,tA,oA){if(z.visible===!1)return;if(z.layers.test(q.layers)){if(z.isGroup)tA=z.renderOrder;else if(z.isLOD)z.autoUpdate===!0&&z.update(q);else if(z.isLight)c.pushLight(z),z.castShadow&&c.pushShadow(z);else if(z.isSprite){if(!z.frustumCulled||hA.intersectsSprite(z)){oA&&aA.setFromMatrixPosition(z.matrixWorld).applyMatrix4(W);let SA=y.update(z),bA=z.material;bA.visible&&h.push(z,SA,bA,tA,aA.z,null)}}else if((z.isMesh||z.isLine||z.isPoints)&&(!z.frustumCulled||hA.intersectsObject(z))){let SA=y.update(z),bA=z.material;if(oA&&(z.boundingSphere!==void 0?(z.boundingSphere===null&&z.computeBoundingSphere(),aA.copy(z.boundingSphere.center)):(SA.boundingSphere===null&&SA.computeBoundingSphere(),aA.copy(SA.boundingSphere.center)),aA.applyMatrix4(z.matrixWorld).applyMatrix4(W)),Array.isArray(bA)){let mA=SA.groups;for(let qA=0,BB=mA.length;qA<BB;qA++){let KA=mA[qA],tB=bA[KA.materialIndex];tB&&tB.visible&&h.push(z,SA,tB,tA,aA.z,KA)}}else bA.visible&&h.push(z,SA,bA,tA,aA.z,null)}}let uA=z.children;for(let SA=0,bA=uA.length;SA<bA;SA++)pg(uA[SA],q,tA,oA)}function TB(z,q,tA,oA){let AA=z.opaque,uA=z.transmissive,SA=z.transparent;c.setupLightsView(tA),IA===!0&&CA.setGlobalState(M.clippingPlanes,tA),oA&&wA.viewport(k.copy(oA)),AA.length>0&&lP(AA,q,tA),uA.length>0&&lP(uA,q,tA),SA.length>0&&lP(SA,q,tA),wA.buffers.depth.setTest(!0),wA.buffers.depth.setMask(!0),wA.buffers.color.setMask(!0),wA.setPolygonOffset(!1)}function nP(z,q,tA,oA){if((tA.isScene===!0?tA.overrideMaterial:null)!==null)return;c.state.transmissionRenderTarget[oA.id]===void 0&&(c.state.transmissionRenderTarget[oA.id]=new pP(1,1,{generateMipmaps:!0,type:J.has("EXT_color_buffer_half_float")||J.has("EXT_color_buffer_float")?_w:JP,minFilter:GP,samples:4,stencilBuffer:D,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:oB.workingColorSpace}));let uA=c.state.transmissionRenderTarget[oA.id],SA=oA.viewport||k;uA.setSize(SA.z*M.transmissionResolutionScale,SA.w*M.transmissionResolutionScale);let bA=M.getRenderTarget(),mA=M.getActiveCubeFace(),qA=M.getActiveMipmapLevel();M.setRenderTarget(uA),M.getClearColor(Z),PA=M.getClearAlpha(),PA<1&&M.setClearColor(16777215,.5),M.clear(),_&&pA.render(tA);let BB=M.toneMapping;M.toneMapping=FQ;let KA=oA.viewport;if(oA.viewport!==void 0&&(oA.viewport=void 0),c.setupLightsView(oA),IA===!0&&CA.setGlobalState(M.clippingPlanes,oA),lP(z,tA,oA),R.updateMultisampleRenderTarget(uA),R.updateRenderTargetMipmap(uA),J.has("WEBGL_multisampled_render_to_texture")===!1){let tB=!1;for(let MB=0,dB=q.length;MB<dB;MB++){let UB=q[MB],HB=UB.object,JA=UB.geometry,jB=UB.material,iB=UB.group;if(jB.side===YP&&HB.layers.test(oA.layers)){let jP=jB.side;jB.side=tP,jB.needsUpdate=!0,vg(HB,tA,oA,JA,jB,iB),jB.side=jP,jB.needsUpdate=!0,tB=!0}}tB===!0&&(R.updateMultisampleRenderTarget(uA),R.updateRenderTargetMipmap(uA))}M.setRenderTarget(bA,mA,qA),M.setClearColor(Z,PA),KA!==void 0&&(oA.viewport=KA),M.toneMapping=BB}function lP(z,q,tA){let oA=q.isScene===!0?q.overrideMaterial:null;for(let AA=0,uA=z.length;AA<uA;AA++){let SA=z[AA],bA=SA.object,mA=SA.geometry,qA=SA.group,BB=SA.material;BB.allowOverride===!0&&oA!==null&&(BB=oA),bA.layers.test(tA.layers)&&vg(bA,q,tA,mA,BB,qA)}}function vg(z,q,tA,oA,AA,uA){z.onBeforeRender(M,q,tA,oA,AA,uA),z.modelViewMatrix.multiplyMatrices(tA.matrixWorldInverse,z.matrixWorld),z.normalMatrix.getNormalMatrix(z.modelViewMatrix),AA.onBeforeRender(M,q,tA,oA,z,uA),AA.transparent===!0&&AA.side===YP&&AA.forceSinglePass===!1?(AA.side=tP,AA.needsUpdate=!0,M.renderBufferDirect(tA,q,oA,AA,z,uA),AA.side=cQ,AA.needsUpdate=!0,M.renderBufferDirect(tA,q,oA,AA,z,uA),AA.side=YP):M.renderBufferDirect(tA,q,oA,AA,z,uA),z.onAfterRender(M,q,tA,oA,AA,uA)}function Iw(z,q,tA){q.isScene!==!0&&(q=v);let oA=TA.get(z),AA=c.state.lights,uA=c.state.shadowsArray,SA=AA.state.version,bA=DA.getParameters(z,AA.state,uA,q,tA),mA=DA.getProgramCacheKey(bA),qA=oA.programs;oA.environment=z.isMeshStandardMaterial?q.environment:null,oA.fog=q.fog,oA.envMap=(z.isMeshStandardMaterial?zA:RA).get(z.envMap||oA.environment),oA.envMapRotation=oA.environment!==null&&z.envMap===null?q.environmentRotation:z.envMapRotation,qA===void 0&&(z.addEventListener("dispose",MA),qA=new Map,oA.programs=qA);let BB=qA.get(mA);if(BB!==void 0){if(oA.currentProgram===BB&&oA.lightsStateVersion===SA)return mQ(z,bA),BB}else bA.uniforms=DA.getUniforms(z),z.onBeforeCompile(bA,M),BB=DA.acquireProgram(bA,mA),qA.set(mA,BB),oA.uniforms=bA.uniforms;let KA=oA.uniforms;return(!z.isShaderMaterial&&!z.isRawShaderMaterial||z.clipping===!0)&&(KA.clippingPlanes=CA.uniform),mQ(z,bA),oA.needsLights=Yg(z),oA.lightsStateVersion=SA,oA.needsLights&&(KA.ambientLightColor.value=AA.state.ambient,KA.lightProbe.value=AA.state.probe,KA.directionalLights.value=AA.state.directional,KA.directionalLightShadows.value=AA.state.directionalShadow,KA.spotLights.value=AA.state.spot,KA.spotLightShadows.value=AA.state.spotShadow,KA.rectAreaLights.value=AA.state.rectArea,KA.ltc_1.value=AA.state.rectAreaLTC1,KA.ltc_2.value=AA.state.rectAreaLTC2,KA.pointLights.value=AA.state.point,KA.pointLightShadows.value=AA.state.pointShadow,KA.hemisphereLights.value=AA.state.hemi,KA.directionalShadowMap.value=AA.state.directionalShadowMap,KA.directionalShadowMatrix.value=AA.state.directionalShadowMatrix,KA.spotShadowMap.value=AA.state.spotShadowMap,KA.spotLightMatrix.value=AA.state.spotLightMatrix,KA.spotLightMap.value=AA.state.spotLightMap,KA.pointShadowMap.value=AA.state.pointShadowMap,KA.pointShadowMatrix.value=AA.state.pointShadowMatrix),oA.currentProgram=BB,oA.uniformsList=null,BB}function rC(z){if(z.uniformsList===null){let q=z.currentProgram.getUniforms();z.uniformsList=lg.seqWithValue(q.seq,z.uniforms)}return z.uniformsList}function mQ(z,q){let tA=TA.get(z);tA.outputColorSpace=q.outputColorSpace,tA.batching=q.batching,tA.batchingColor=q.batchingColor,tA.instancing=q.instancing,tA.instancingColor=q.instancingColor,tA.instancingMorph=q.instancingMorph,tA.skinning=q.skinning,tA.morphTargets=q.morphTargets,tA.morphNormals=q.morphNormals,tA.morphColors=q.morphColors,tA.morphTargetsCount=q.morphTargetsCount,tA.numClippingPlanes=q.numClippingPlanes,tA.numIntersection=q.numClipIntersection,tA.vertexAlphas=q.vertexAlphas,tA.vertexTangents=q.vertexTangents,tA.toneMapping=q.toneMapping}function mo(z,q,tA,oA,AA){q.isScene!==!0&&(q=v),R.resetTextureUnits();let uA=q.fog,SA=oA.isMeshStandardMaterial?q.environment:null,bA=p===null?M.outputColorSpace:p.isXRRenderTarget===!0?p.texture.colorSpace:ww,mA=(oA.isMeshStandardMaterial?zA:RA).get(oA.envMap||SA),qA=oA.vertexColors===!0&&!!tA.attributes.color&&tA.attributes.color.itemSize===4,BB=!!tA.attributes.tangent&&(!!oA.normalMap||oA.anisotropy>0),KA=!!tA.morphAttributes.position,tB=!!tA.morphAttributes.normal,MB=!!tA.morphAttributes.color,dB=FQ;oA.toneMapped&&(p===null||p.isXRRenderTarget===!0)&&(dB=M.toneMapping);let UB=tA.morphAttributes.position||tA.morphAttributes.normal||tA.morphAttributes.color,HB=UB!==void 0?UB.length:0,JA=TA.get(oA),jB=c.state.lights;if(IA===!0&&(b===!0||z!==a)){let iP=z===a&&oA.id===f;CA.setState(oA,z,iP)}let iB=!1;oA.version===JA.__version?(JA.needsLights&&JA.lightsStateVersion!==jB.state.version||JA.outputColorSpace!==bA||AA.isBatchedMesh&&JA.batching===!1||!AA.isBatchedMesh&&JA.batching===!0||AA.isBatchedMesh&&JA.batchingColor===!0&&AA.colorTexture===null||AA.isBatchedMesh&&JA.batchingColor===!1&&AA.colorTexture!==null||AA.isInstancedMesh&&JA.instancing===!1||!AA.isInstancedMesh&&JA.instancing===!0||AA.isSkinnedMesh&&JA.skinning===!1||!AA.isSkinnedMesh&&JA.skinning===!0||AA.isInstancedMesh&&JA.instancingColor===!0&&AA.instanceColor===null||AA.isInstancedMesh&&JA.instancingColor===!1&&AA.instanceColor!==null||AA.isInstancedMesh&&JA.instancingMorph===!0&&AA.morphTexture===null||AA.isInstancedMesh&&JA.instancingMorph===!1&&AA.morphTexture!==null||JA.envMap!==mA||oA.fog===!0&&JA.fog!==uA||JA.numClippingPlanes!==void 0&&(JA.numClippingPlanes!==CA.numPlanes||JA.numIntersection!==CA.numIntersection)||JA.vertexAlphas!==qA||JA.vertexTangents!==BB||JA.morphTargets!==KA||JA.morphNormals!==tB||JA.morphColors!==MB||JA.toneMapping!==dB||JA.morphTargetsCount!==HB)&&(iB=!0):(iB=!0,JA.__version=oA.version);let jP=JA.currentProgram;iB===!0&&(jP=Iw(oA,q,AA));let nD=!1,RP=!1,Gg=!1,RB=jP.getUniforms(),yP=JA.uniforms;if(wA.useProgram(jP.program)&&(nD=!0,RP=!0,Gg=!0),oA.id!==f&&(f=oA.id,RP=!0),nD||a!==z){wA.buffers.depth.getReversed()&&z.reversedDepth!==!0&&(z._reversedDepth=!0,z.updateProjectionMatrix()),RB.setValue(u,"projectionMatrix",z.projectionMatrix),RB.setValue(u,"viewMatrix",z.matrixWorldInverse);let MP=RB.map.cameraPosition;MP!==void 0&&MP.setValue(u,eA.setFromMatrixPosition(z.matrixWorld)),$.logarithmicDepthBuffer&&RB.setValue(u,"logDepthBufFC",2/(Math.log(z.far+1)/Math.LN2)),(oA.isMeshPhongMaterial||oA.isMeshToonMaterial||oA.isMeshLambertMaterial||oA.isMeshBasicMaterial||oA.isMeshStandardMaterial||oA.isShaderMaterial)&&RB.setValue(u,"isOrthographic",z.isOrthographicCamera===!0),a!==z&&(a=z,RP=!0,Gg=!0)}if(AA.isSkinnedMesh){RB.setOptional(u,AA,"bindMatrix"),RB.setOptional(u,AA,"bindMatrixInverse");let iP=AA.skeleton;iP&&(iP.boneTexture===null&&iP.computeBoneTexture(),RB.setValue(u,"boneTexture",iP.boneTexture,R))}AA.isBatchedMesh&&(RB.setOptional(u,AA,"batchingTexture"),RB.setValue(u,"batchingTexture",AA._matricesTexture,R),RB.setOptional(u,AA,"batchingIdTexture"),RB.setValue(u,"batchingIdTexture",AA._indirectTexture,R),RB.setOptional(u,AA,"batchingColorTexture"),AA._colorsTexture!==null&&RB.setValue(u,"batchingColorTexture",AA._colorsTexture,R));let WP=tA.morphAttributes;if((WP.position!==void 0||WP.normal!==void 0||WP.color!==void 0)&&FA.update(AA,tA,jP),(RP||JA.receiveShadow!==AA.receiveShadow)&&(JA.receiveShadow=AA.receiveShadow,RB.setValue(u,"receiveShadow",AA.receiveShadow)),oA.isMeshGouraudMaterial&&oA.envMap!==null&&(yP.envMap.value=mA,yP.flipEnvMap.value=mA.isCubeTexture&&mA.isRenderTargetTexture===!1?-1:1),oA.isMeshStandardMaterial&&oA.envMap===null&&q.environment!==null&&(yP.envMapIntensity.value=q.environmentIntensity),RP&&(RB.setValue(u,"toneMappingExposure",M.toneMappingExposure),JA.needsLights&&rw(yP,Gg),uA&&oA.fog===!0&&gA.refreshFogUniforms(yP,uA),gA.refreshMaterialUniforms(yP,oA,G,N,c.state.transmissionRenderTarget[z.id]),lg.upload(u,rC(JA),yP,R)),oA.isShaderMaterial&&oA.uniformsNeedUpdate===!0&&(lg.upload(u,rC(JA),yP,R),oA.uniformsNeedUpdate=!1),oA.isSpriteMaterial&&RB.setValue(u,"center",AA.center),RB.setValue(u,"modelViewMatrix",AA.modelViewMatrix),RB.setValue(u,"normalMatrix",AA.normalMatrix),RB.setValue(u,"modelMatrix",AA.matrixWorld),oA.isShaderMaterial||oA.isRawShaderMaterial){let iP=oA.uniformsGroups;for(let MP=0,bo=iP.length;MP<bo;MP++){let Fw=iP[MP];cA.update(Fw,jP),cA.bind(Fw,jP)}}return jP}function rw(z,q){z.ambientLightColor.needsUpdate=q,z.lightProbe.needsUpdate=q,z.directionalLights.needsUpdate=q,z.directionalLightShadows.needsUpdate=q,z.pointLights.needsUpdate=q,z.pointLightShadows.needsUpdate=q,z.spotLights.needsUpdate=q,z.spotLightShadows.needsUpdate=q,z.rectAreaLights.needsUpdate=q,z.hemisphereLights.needsUpdate=q}function Yg(z){return z.isMeshLambertMaterial||z.isMeshToonMaterial||z.isMeshPhongMaterial||z.isMeshStandardMaterial||z.isShadowMaterial||z.isShaderMaterial&&z.lights===!0}this.getActiveCubeFace=function(){return U},this.getActiveMipmapLevel=function(){return d},this.getRenderTarget=function(){return p},this.setRenderTargetTextures=function(z,q,tA){let oA=TA.get(z);oA.__autoAllocateDepthBuffer=z.resolveDepthBuffer===!1,oA.__autoAllocateDepthBuffer===!1&&(oA.__useRenderToTexture=!1),TA.get(z.texture).__webglTexture=q,TA.get(z.depthTexture).__webglTexture=oA.__autoAllocateDepthBuffer?void 0:tA,oA.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(z,q){let tA=TA.get(z);tA.__webglFramebuffer=q,tA.__useDefaultFramebuffer=q===void 0};let GI=u.createFramebuffer();this.setRenderTarget=function(z,q=0,tA=0){p=z,U=q,d=tA;let oA=!0,AA=null,uA=!1,SA=!1;if(z){let mA=TA.get(z);if(mA.__useDefaultFramebuffer!==void 0)wA.bindFramebuffer(u.FRAMEBUFFER,null),oA=!1;else if(mA.__webglFramebuffer===void 0)R.setupRenderTarget(z);else if(mA.__hasExternalTextures)R.rebindTextures(z,TA.get(z.texture).__webglTexture,TA.get(z.depthTexture).__webglTexture);else if(z.depthBuffer){let KA=z.depthTexture;if(mA.__boundDepthTexture!==KA){if(KA!==null&&TA.has(KA)&&(z.width!==KA.image.width||z.height!==KA.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(z)}}let qA=z.texture;(qA.isData3DTexture||qA.isDataArrayTexture||qA.isCompressedArrayTexture)&&(SA=!0);let BB=TA.get(z).__webglFramebuffer;z.isWebGLCubeRenderTarget?(Array.isArray(BB[q])?AA=BB[q][tA]:AA=BB[q],uA=!0):z.samples>0&&R.useMultisampledRTT(z)===!1?AA=TA.get(z).__webglMultisampledFramebuffer:Array.isArray(BB)?AA=BB[tA]:AA=BB,k.copy(z.viewport),O.copy(z.scissor),V=z.scissorTest}else k.copy(BA).multiplyScalar(G).floor(),O.copy(X).multiplyScalar(G).floor(),V=nA;if(tA!==0&&(AA=GI),wA.bindFramebuffer(u.FRAMEBUFFER,AA)&&oA&&wA.drawBuffers(z,AA),wA.viewport(k),wA.scissor(O),wA.setScissorTest(V),uA){let mA=TA.get(z.texture);u.framebufferTexture2D(u.FRAMEBUFFER,u.COLOR_ATTACHMENT0,u.TEXTURE_CUBE_MAP_POSITIVE_X+q,mA.__webglTexture,tA)}else if(SA){let mA=q;for(let qA=0;qA<z.textures.length;qA++){let BB=TA.get(z.textures[qA]);u.framebufferTextureLayer(u.FRAMEBUFFER,u.COLOR_ATTACHMENT0+qA,BB.__webglTexture,tA,mA)}}else if(z!==null&&tA!==0){let mA=TA.get(z.texture);u.framebufferTexture2D(u.FRAMEBUFFER,u.COLOR_ATTACHMENT0,u.TEXTURE_2D,mA.__webglTexture,tA)}f=-1},this.readRenderTargetPixels=function(z,q,tA,oA,AA,uA,SA,bA=0){if(!(z&&z.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let mA=TA.get(z).__webglFramebuffer;if(z.isWebGLCubeRenderTarget&&SA!==void 0&&(mA=mA[SA]),mA){wA.bindFramebuffer(u.FRAMEBUFFER,mA);try{let qA=z.textures[bA],BB=qA.format,KA=qA.type;if(!$.textureFormatReadable(BB)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!$.textureTypeReadable(KA)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=z.width-oA&&tA>=0&&tA<=z.height-AA&&(z.textures.length>1&&u.readBuffer(u.COLOR_ATTACHMENT0+bA),u.readPixels(q,tA,oA,AA,K.convert(BB),K.convert(KA),uA))}finally{let qA=p!==null?TA.get(p).__webglFramebuffer:null;wA.bindFramebuffer(u.FRAMEBUFFER,qA)}}},this.readRenderTargetPixelsAsync=async function(z,q,tA,oA,AA,uA,SA,bA=0){if(!(z&&z.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let mA=TA.get(z).__webglFramebuffer;if(z.isWebGLCubeRenderTarget&&SA!==void 0&&(mA=mA[SA]),mA)if(q>=0&&q<=z.width-oA&&tA>=0&&tA<=z.height-AA){wA.bindFramebuffer(u.FRAMEBUFFER,mA);let qA=z.textures[bA],BB=qA.format,KA=qA.type;if(!$.textureFormatReadable(BB))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!$.textureTypeReadable(KA))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let tB=u.createBuffer();u.bindBuffer(u.PIXEL_PACK_BUFFER,tB),u.bufferData(u.PIXEL_PACK_BUFFER,uA.byteLength,u.STREAM_READ),z.textures.length>1&&u.readBuffer(u.COLOR_ATTACHMENT0+bA),u.readPixels(q,tA,oA,AA,K.convert(BB),K.convert(KA),0);let MB=p!==null?TA.get(p).__webglFramebuffer:null;wA.bindFramebuffer(u.FRAMEBUFFER,MB);let dB=u.fenceSync(u.SYNC_GPU_COMMANDS_COMPLETE,0);return u.flush(),await hc(u,dB,4),u.bindBuffer(u.PIXEL_PACK_BUFFER,tB),u.getBufferSubData(u.PIXEL_PACK_BUFFER,0,uA),u.deleteBuffer(tB),u.deleteSync(dB),uA}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(z,q=null,tA=0){let oA=Math.pow(2,-tA),AA=Math.floor(z.image.width*oA),uA=Math.floor(z.image.height*oA),SA=q!==null?q.x:0,bA=q!==null?q.y:0;R.setTexture2D(z,0),u.copyTexSubImage2D(u.TEXTURE_2D,tA,0,0,SA,bA,AA,uA),wA.unbindTexture()};let NI=u.createFramebuffer(),SI=u.createFramebuffer();this.copyTextureToTexture=function(z,q,tA=null,oA=null,AA=0,uA=null){uA===null&&(AA!==0?(yD("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),uA=AA,AA=0):uA=0);let SA,bA,mA,qA,BB,KA,tB,MB,dB,UB=z.isCompressedTexture?z.mipmaps[uA]:z.image;if(tA!==null)SA=tA.max.x-tA.min.x,bA=tA.max.y-tA.min.y,mA=tA.isBox3?tA.max.z-tA.min.z:1,qA=tA.min.x,BB=tA.min.y,KA=tA.isBox3?tA.min.z:0;else{let WP=Math.pow(2,-AA);SA=Math.floor(UB.width*WP),bA=Math.floor(UB.height*WP),z.isDataArrayTexture?mA=UB.depth:z.isData3DTexture?mA=Math.floor(UB.depth*WP):mA=1,qA=0,BB=0,KA=0}oA!==null?(tB=oA.x,MB=oA.y,dB=oA.z):(tB=0,MB=0,dB=0);let HB=K.convert(q.format),JA=K.convert(q.type),jB;q.isData3DTexture?(R.setTexture3D(q,0),jB=u.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(R.setTexture2DArray(q,0),jB=u.TEXTURE_2D_ARRAY):(R.setTexture2D(q,0),jB=u.TEXTURE_2D),u.pixelStorei(u.UNPACK_FLIP_Y_WEBGL,q.flipY),u.pixelStorei(u.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),u.pixelStorei(u.UNPACK_ALIGNMENT,q.unpackAlignment);let iB=u.getParameter(u.UNPACK_ROW_LENGTH),jP=u.getParameter(u.UNPACK_IMAGE_HEIGHT),nD=u.getParameter(u.UNPACK_SKIP_PIXELS),RP=u.getParameter(u.UNPACK_SKIP_ROWS),Gg=u.getParameter(u.UNPACK_SKIP_IMAGES);u.pixelStorei(u.UNPACK_ROW_LENGTH,UB.width),u.pixelStorei(u.UNPACK_IMAGE_HEIGHT,UB.height),u.pixelStorei(u.UNPACK_SKIP_PIXELS,qA),u.pixelStorei(u.UNPACK_SKIP_ROWS,BB),u.pixelStorei(u.UNPACK_SKIP_IMAGES,KA);let RB=z.isDataArrayTexture||z.isData3DTexture,yP=q.isDataArrayTexture||q.isData3DTexture;if(z.isDepthTexture){let WP=TA.get(z),iP=TA.get(q),MP=TA.get(WP.__renderTarget),bo=TA.get(iP.__renderTarget);wA.bindFramebuffer(u.READ_FRAMEBUFFER,MP.__webglFramebuffer),wA.bindFramebuffer(u.DRAW_FRAMEBUFFER,bo.__webglFramebuffer);for(let Fw=0;Fw<mA;Fw++)RB&&(u.framebufferTextureLayer(u.READ_FRAMEBUFFER,u.COLOR_ATTACHMENT0,TA.get(z).__webglTexture,AA,KA+Fw),u.framebufferTextureLayer(u.DRAW_FRAMEBUFFER,u.COLOR_ATTACHMENT0,TA.get(q).__webglTexture,uA,dB+Fw)),u.blitFramebuffer(qA,BB,SA,bA,tB,MB,SA,bA,u.DEPTH_BUFFER_BIT,u.NEAREST);wA.bindFramebuffer(u.READ_FRAMEBUFFER,null),wA.bindFramebuffer(u.DRAW_FRAMEBUFFER,null)}else if(AA!==0||z.isRenderTargetTexture||TA.has(z)){let WP=TA.get(z),iP=TA.get(q);wA.bindFramebuffer(u.READ_FRAMEBUFFER,NI),wA.bindFramebuffer(u.DRAW_FRAMEBUFFER,SI);for(let MP=0;MP<mA;MP++)RB?u.framebufferTextureLayer(u.READ_FRAMEBUFFER,u.COLOR_ATTACHMENT0,WP.__webglTexture,AA,KA+MP):u.framebufferTexture2D(u.READ_FRAMEBUFFER,u.COLOR_ATTACHMENT0,u.TEXTURE_2D,WP.__webglTexture,AA),yP?u.framebufferTextureLayer(u.DRAW_FRAMEBUFFER,u.COLOR_ATTACHMENT0,iP.__webglTexture,uA,dB+MP):u.framebufferTexture2D(u.DRAW_FRAMEBUFFER,u.COLOR_ATTACHMENT0,u.TEXTURE_2D,iP.__webglTexture,uA),AA!==0?u.blitFramebuffer(qA,BB,SA,bA,tB,MB,SA,bA,u.COLOR_BUFFER_BIT,u.NEAREST):yP?u.copyTexSubImage3D(jB,uA,tB,MB,dB+MP,qA,BB,SA,bA):u.copyTexSubImage2D(jB,uA,tB,MB,qA,BB,SA,bA);wA.bindFramebuffer(u.READ_FRAMEBUFFER,null),wA.bindFramebuffer(u.DRAW_FRAMEBUFFER,null)}else yP?z.isDataTexture||z.isData3DTexture?u.texSubImage3D(jB,uA,tB,MB,dB,SA,bA,mA,HB,JA,UB.data):q.isCompressedArrayTexture?u.compressedTexSubImage3D(jB,uA,tB,MB,dB,SA,bA,mA,HB,UB.data):u.texSubImage3D(jB,uA,tB,MB,dB,SA,bA,mA,HB,JA,UB):z.isDataTexture?u.texSubImage2D(u.TEXTURE_2D,uA,tB,MB,SA,bA,HB,JA,UB.data):z.isCompressedTexture?u.compressedTexSubImage2D(u.TEXTURE_2D,uA,tB,MB,UB.width,UB.height,HB,UB.data):u.texSubImage2D(u.TEXTURE_2D,uA,tB,MB,SA,bA,HB,JA,UB);u.pixelStorei(u.UNPACK_ROW_LENGTH,iB),u.pixelStorei(u.UNPACK_IMAGE_HEIGHT,jP),u.pixelStorei(u.UNPACK_SKIP_PIXELS,nD),u.pixelStorei(u.UNPACK_SKIP_ROWS,RP),u.pixelStorei(u.UNPACK_SKIP_IMAGES,Gg),uA===0&&q.generateMipmaps&&u.generateMipmap(jB),wA.unbindTexture()},this.initRenderTarget=function(z){TA.get(z).__webglFramebuffer===void 0&&R.setupRenderTarget(z)},this.initTexture=function(z){z.isCubeTexture?R.setTextureCube(z,0):z.isData3DTexture?R.setTexture3D(z,0):z.isDataArrayTexture||z.isCompressedArrayTexture?R.setTexture2DArray(z,0):R.setTexture2D(z,0),wA.unbindTexture()},this.resetState=function(){U=0,d=0,p=null,wA.reset(),sA.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return HP}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(A){this._outputColorSpace=A;let B=this.getContext();B.drawingBufferColorSpace=oB._getDrawingBufferColorSpace(A),B.unpackColorSpace=oB._getUnpackColorSpace()}};var XA=Math.PI*2,dA=(w,A,B)=>w+(A-w)*B,FB=(w,A=0,B=1)=>w<A?A:w>B?B:w,$A=(w,A,B)=>(B=FB((B-w)/(A-w)),B*B*(3-2*B)),aB=w=>()=>{w|=0,w=w+1831565813|0;let A=Math.imul(w^w>>>15,1|w);return A=A+Math.imul(A^A>>>7,61|A)^A,((A^A>>>14)>>>0)/4294967296},gD=(w,A)=>{let B=Math.imul(w,374761393)+Math.imul(A,668265263)|0;return B=Math.imul(B^B>>>13,1274126177),((B^B>>>16)>>>0)/4294967296},JB=(w,A)=>{let B=Math.floor(w),P=Math.floor(A),Q=w-B,D=A-P;return Q=Q*Q*(3-2*Q),D=D*D*(3-2*D),dA(dA(gD(B,P),gD(B+1,P),Q),dA(gD(B,P+1),gD(B+1,P+1),Q),D)},fQ=(w,A,B=4)=>{let P=0,Q=.5;for(let D=0;D<B;D++)P+=Q*JB(w,A),w=w*2.03+17.1,A=A*2.03+9.7,Q*=.5;return P},eD=4096,e4=w=>112+8*Math.sin(3*w)+4.5*Math.sin(5*w+1),CC=new Float32Array(eD+1),tC=new Float32Array(eD+1),ED=new Float32Array(eD+1);for(let w=0;w<=eD;w++){let A=w/eD*XA,B=e4(A);CC[w]=Math.cos(A)*B,tC[w]=Math.sin(A)*B,ED[w]=w?ED[w-1]+Math.hypot(CC[w]-CC[w-1],tC[w]-tC[w-1]):0}var WA=ED[eD],gi=w=>{w=(w%WA+WA)%WA;let A=0,B=eD;for(;B-A>1;){let Q=A+B>>1;ED[Q]<=w?A=Q:B=Q}let P=(w-ED[A])/(ED[B]-ED[A]);return[dA(CC[A],CC[B],P),dA(tC[A],tC[B],P)]},Rg=2048,OQ=new Float32Array(Rg*4);for(let w=0;w<Rg;w++){let A=w/Rg*WA,B=gi(A),P=gi(A-.6),Q=gi(A+.6),D=Q[0]-P[0],g=Q[1]-P[1],E=Math.hypot(D,g);OQ.set([B[0],B[1],D/E,g/E],w*4)}var AB=(w,A=0,B=0,P={})=>{let Q=(w/WA%1+1)%1*Rg,D=Math.floor(Q)%Rg,g=(D+1)%Rg,E=Q-Math.floor(Q),e=dA(OQ[D*4],OQ[g*4],E),C=dA(OQ[D*4+1],OQ[g*4+1],E),t=dA(OQ[D*4+2],OQ[g*4+2],E),o=dA(OQ[D*4+3],OQ[g*4+3],E),s=Math.hypot(t,o);return t/=s,o/=s,P.x=e-o*A,P.z=C+t*A,P.y=B,P.tx=t,P.tz=o,P},oC=(w,A,B)=>Math.sin(w/WA*XA*A+B),ug=w=>(w/WA%1+1)%1,xg=(w,A,B,P,Q)=>$A(A,B,w)*(1-$A(P,Q,w)),iw=w=>xg(ug(w),.15,.195,.335,.372),sC=w=>xg(ug(w),.34,.378,.462,.498),Ei=w=>xg(ug(w),.352,.398,.442,.488),VP=w=>xg(ug(w),.02,.062,.128,.172),XB=w=>xg(ug(w),.572,.598,.698,.728),GB=w=>xg(ug(w),.738,.785,.885,.94),VB=(w,A)=>{let B=iw(w),P=A<0?sC(w):0,Q=JB(w*.055,A*5+20);return Math.max(B*((A<0?17:14)+9*Q),P*(29+7*JB(w*.09,4)))},Bh=(w,A)=>{let B=Math.floor(w),P=Math.floor(A),Q=9,D=0;for(let g=-1;g<2;g++)for(let E=-1;E<2;E++){let e=gD(B+g,P+E+500),C=gD(B+g+900,P+E),t=Math.hypot(B+g+e-w,P+E+C-A);t<Q&&(Q=t,D=gD(B+g+77,P+E+33))}return D},NP=(w,A,B)=>{let P=JB(w*.07+B*9,3)*1.6,Q=Math.max(0,A)/4.4+P,D=Math.floor(Q),g=Q-D,E=Math.min(1,Math.max(0,A)/5);return Math.max(.4+A*.02,.9+A*.07+(D+$A(.8,1,g)-Math.floor(P)-$A(.8,1,P%1))*.95+(fQ(w*.1+B*31+60,A*.1,3)-.45)*5.5*E+(Bh(w*.42+B*70+JB(w*.5,A*.5)*.5,A*.55)-.5)*1.5*(.35+.65*E)+(Bh(w*1.05+9,A*1.2+B*8)-.5)*.42+(fQ(w*.9,A*.9+B*50,2)-.37)*.5)},eB=(w,A)=>(A<0?11.5*Ei(w)+36*GB(w):2.6*GB(w))+4.7+.9*oC(w,7,A)+.55*oC(w,17,A*2.3)+.3*oC(w,41,A*4),nC=w=>(1-VP(w))*Math.max(.95*GB(w),$A(.15,.75,oC(w,4,.4)*.7+oC(w,9,2)*.3)),ZB=(w,A)=>{let B=A<0?-1:1,P=AB(w,A),Q=Math.abs(A)-eB(w,B),D=fQ(P.x*.09,P.z*.09,3)-.45,g=JB(P.x*.7,P.z*.7)-.5;if(Q<0){let t=$A(0,3.6,-Q);return-.08-1.15*t+(D*.5+g*.14)*t-(A<0?5.5*GB(w)*$A(3,20,-A)*$A(1,14,-Q):0)}let E=nC(w),e=VB(w,B),C=$A(0,1.1,Q)*.42-.06+$A(1,9,Q)*(.9+D*1.7)*(1-Math.min(1,e/6)*.8)+$A(7,34,Q)*(8+D*15)*(1-.45*E)*(1-Math.min(1,e/10)*.7)+g*.16*$A(.2,1.5,Q);if(e>1.2){let t=NP(w,e-1,B);C+=$A(t+.4,t+2.2,Q)*(e-1.1)}return C},ei=new Y(.5,.62,-.42).normalize(),CB={sunD:{value:ei},sunC:{value:new YA(7.6,6.5,4.7)},skyC:{value:new YA(.95,1.22,1.5)},gndC:{value:new YA(.42,.5,.2)},fogC:{value:new YA(.66,.86,.92)},fogD:{value:.0052},tSh:{value:null},shM:{value:new ZA},tTop:{value:null},topS:{value:1},t:{value:0},cam:{value:new Y},clipY:{value:-99},bird:{value:new Y(0,-50,0)},wL:{value:new Y(0,-50,0)},wR:{value:new Y(0,-50,0)},soft:{value:1},near:{value:0},lfR:{value:0},shPx:{value:1/8192}},LQ=`
uniform vec3 sunD,sunC,skyC,gndC,fogC,cam,bird,wL,wR;uniform float fogD,topS,t,clipY,soft,shPx,lfR;uniform highp sampler2DShadow tSh;uniform sampler2D tTop;uniform mat4 shM;
float hash(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float hash3(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
float blob(vec3 P,vec3 c,float r){vec3 q=c-P;float a=dot(q,sunD);if(a<0.)return 1.;float d=length(q-sunD*a);return mix(1.,smoothstep(r*.55,r*1.25+a*.03,d),.8);}
float shade1(vec3 P){vec4 q=shM*vec4(P,1.);return texture(tSh,vec3(q.xy,q.z-.0004));}
float sunSh(vec3 P,vec2 fc){vec4 q=shM*vec4(P,1.);q.z-=.0005;float a=fract(52.98*fract(dot(floor(fc),vec2(.0671,.00584))))*6.283,s=0.;mat2 m=mat2(cos(a),-sin(a),sin(a),cos(a));float r=shPx*1.5;
 if(distance(P,cam)>26.)return .5*(texture(tSh,vec3(q.xy+m*vec2(.6,.2)*r,q.z))+texture(tSh,vec3(q.xy-m*vec2(.6,.2)*r,q.z)));
 s=texture(tSh,vec3(q.xy+m*vec2(.35,0.)*r,q.z))+texture(tSh,vec3(q.xy+m*vec2(-.45,.7)*r,q.z))+texture(tSh,vec3(q.xy+m*vec2(-.5,-.75)*r,q.z))+texture(tSh,vec3(q.xy+m*vec2(1.,.55)*r,q.z));
 return s*.25*blob(P,bird,.34)*blob(P,wL,.24)*blob(P,wR,.24);}
/* how much open sky a point sees, from the blurred height of the canopy above it */
float skyVis(vec3 P){vec2 u=P.xz*topS+.5;float v=0.;for(int i=0;i<2;i++){vec2 m=textureLod(tTop,u,i==0?2.5:4.5).rg;float d=m.x-P.y-.4,va=max(m.y-m.x*m.x,.6);v+=d<0.?1.:va/(va+d*d);}return mix(.2,1.,v*.5);}
vec3 fog(vec3 c,vec3 P){vec3 d=P-cam;float l=length(d);d/=l;float k=1.-exp(-pow(l*fogD,1.35)*exp(-max(P.y-6.,0.)*.016));float s=pow(max(dot(d,sunD),0.),5.);return mix(c,fogC*(.72+.25*d.y)+vec3(1.,.82,.5)*s*.75,k);}
vec3 amb(vec3 N,vec3 P,float ao){return mix(gndC,skyC,N.y*.5+.5)*skyVis(P)*ao;}
float ggx(vec3 N,vec3 V,float r){vec3 H=normalize(V+sunD);float a=r*r,a2=a*a,n=max(dot(N,H),0.),d=n*n*(a2-1.)+1.;return a2/(3.14*d*d)*.25/max(.1,dot(sunD,H));}
`,zg=(w={})=>{let A={...CB};for(let B in w)A[B]=w[B]&&typeof w[B]=="object"&&"value"in w[B]?w[B]:{value:w[B]};return A},fB=({u:w={},vs:A="",vm:B="",fs:P="",fm:Q,a2c:D=!1,def:g={},side:E=YP})=>{let e=`varying vec3 P;varying vec3 N;varying vec2 vU;${A}
#ifndef FRAG
void main(){mat4 M=modelMatrix;
#ifdef USE_INSTANCING
M=M*instanceMatrix;
#endif
vec3 p=position,n=normal;vU=uv;vec4 W;${B.includes("W=")?B:B+"W=M*vec4(p,1.);"}
N=normalize(mat3(M)*n);P=W.xyz;gl_Position=projectionMatrix*viewMatrix*W;}
#endif`,C=new CP({uniforms:zg(w),defines:g,side:E,vertexShader:LQ.replace(/uniform highp sampler2DShadow tSh;/,"uniform highp sampler2DShadow tSh;")+e,fragmentShader:LQ+`varying vec3 P;varying vec3 N;varying vec2 vU;${P}
void main(){if(P.y<clipY)discard;vec3 V=normalize(cam-P),n=normalize(N);vec3 col=vec3(0.);float A=1.;
${Q}
#ifdef DEPTH
gl_FragColor=vec4(P.y,P.y*P.y,0.,1.);
#else
gl_FragColor=vec4(fog(col,P),A);
#endif
}`});C.alphaToCoverage=D;let t=C.clone();return t.uniforms=C.uniforms,t.defines={...g,DEPTH:1},t.alphaToCoverage=!1,C.userData.depth=t,C},sB={},Ph=async w=>Promise.all(Object.entries(w).map(async([A,B])=>{let P=await(await fetch(B)).blob(),Q=await createImageBitmap(P,{premultiplyAlpha:"none",imageOrientation:"flipY",colorSpaceConversion:"none"}),D=new xB(Q);D.flipY=!1,D.generateMipmaps=!0,D.minFilter=GP,D.wrapS=D.wrapT=/^leaf|^jlf/.test(A)?IP:Qw,D.anisotropy=8,D.colorSpace=/n$/.test(A)&&A!=="n"?XP:BP,D.needsUpdate=!0,sB[A]={value:D}})),CD=`
vec3 triW(vec3 n){vec3 w=pow(abs(n),vec3(5.));return w/(w.x+w.y+w.z);}
vec4 tri(sampler2D a,vec3 p,vec3 w){return texture(a,p.zy)*w.x+texture(a,p.xz)*w.y+texture(a,p.xy)*w.z;}
vec3 triN(sampler2D a,vec3 p,vec3 w,vec3 n,float k){vec2 x=texture(a,p.zy).rg*2.-1.,y=texture(a,p.xz).rg*2.-1.,z=texture(a,p.xy).rg*2.-1.;return normalize(n+k*(vec3(0.,x.y,x.x)*w.x+vec3(y.x,0.,y.y)*w.y+vec3(z.xy,0.)*w.z));}
`;var CQ=S.Vector3,qB=.78,Ci=.94,tD={RAD:qB,LIP:Ci,GAP:3.05,SP:14},cw=[];{let w=Math.round(WA/tD.SP);for(let A=0;A<w;A++)cw.push(A*WA/w)}var C4=(w,A)=>{let B=[],P=[],Q=[],D=[],E=new CQ,e=new CQ,C=A.clone();for(let o of w){E.copy(C).addScaledVector(o.a,-C.dot(o.a)).normalize(),e.crossVectors(o.a,E);for(let s=0;s<=44;s++){let n=Math.cos(s/44*XA),i=Math.sin(s/44*XA),I=E.x*n+e.x*i,h=E.y*n+e.y*i,c=E.z*n+e.z*i;B.push(o.c.x+I*o.r,o.c.y+h*o.r,o.c.z+c*o.r);let r=Math.hypot(o.nr,o.na)||1;P.push((I*o.nr+o.a.x*o.na)/r,(h*o.nr+o.a.y*o.na)/r,(c*o.nr+o.a.z*o.na)/r),Q.push(s/44,o.l)}}for(let o=0;o<w.length-1;o++)for(let s=0;s<44;s++){let n=o*45+s,i=n+44+1;D.push(n,n+1,i,i,n+1,i+1)}let t=new S.BufferGeometry;return t.setAttribute("position",new S.Float32BufferAttribute(B,3)),t.setAttribute("normal",new S.Float32BufferAttribute(P,3)),t.setAttribute("uv",new S.Float32BufferAttribute(Q,2)),t.setIndex(D),t},Qh=w=>{let A=[],B=qB-.1,P=.045,Q=(g,E,e,C)=>A.push([g,E,e,C]);Q(2.6,B,-1,0),Q(P,B,-1,0);for(let g=0;g<=5;g++){let E=g/5*Math.PI/2;Q(P-P*Math.sin(E),B+P-P*Math.cos(E),-Math.cos(E),-Math.sin(E))}for(let g=0;g<=5;g++){let E=g/5*Math.PI/2;Q(P-P*Math.cos(E),Ci-P+P*Math.sin(E),Math.sin(E),-Math.cos(E))}((g,E,e)=>{for(let C=0;C<=4;C++){let t=C/4*Math.PI/2;Q(E-P+P*Math.sin(t),e-P+P*Math.cos(t),Math.cos(t),Math.sin(t))}Q(E,qB+.03,0,1);for(let C=0;C<=3;C++){let t=C/3*Math.PI/2;Q(E+.03*Math.sin(t),qB+.03-.03*Math.sin(t),Math.sin(t),Math.cos(t))}})(0,.56,Ci);for(let g=3.3;g<w-.6;g+=3.3){Q(g-.03,qB,1,0);for(let E=0;E<=3;E++){let e=E/3*Math.PI/2;Q(g+.03-.03*Math.cos(e)-.03,qB+.045*Math.sin(e),Math.sin(e)+.2,-Math.cos(e))}Q(g+.2,qB+.045,1,0);for(let E=0;E<=3;E++){let e=E/3*Math.PI/2;Q(g+.2+.03*Math.sin(e),qB+.045*Math.cos(e),Math.cos(e)+.2,Math.sin(e))}Q(g+.26,qB,1,0)}return Q(w,qB,1,0),A},wh=(w,A,B)=>{let P=aB(A),Q=[],D=B.map(E=>fB({u:{tE:E.tex,tR:sB.rock,tRn:sB.rockn,tM:sB.moss},fs:"uniform samplerCube tE;uniform sampler2D tR,tRn,tM;"+CD,fm:`
 #ifndef DEPTH
 if(dot(n,V)<0.)n=-n;vec3 w=triW(n);vec4 g=tri(tRn,P*.5,w);float gr=vn(vec2(vU.x*40.,vU.y*.7))*.6+vn(vec2(vU.x*140.,vU.y*1.6))*.4,sp=vn(P.xz*7.+P.y*9.);
 vec3 al=vec3(.006,.185,.016);al=mix(al,vec3(.012,.245,.024),smoothstep(.3,.8,gr));float dirt=smoothstep(.52,.95,gr+.35*smoothstep(1.4,-.2,P.y));al=mix(al,vec3(.05,.11,.025),dirt*.55);
 float ms=smoothstep(.72,1.,vn(P.xz*2.3+P.y*1.7)*.75+.55*smoothstep(1.,-.1,P.y)+.12*n.y+(sp-.5)*.3);
 float ro=mix(.10,.30,gr*.6+sp*.4)+dirt*.18+ms*.5;vec3 nn=normalize(n+(g.rgb-.5).xyz*vec3(.035)*(1.+dirt*2.)+ms*(tri(tRn,P*1.7,w).rgb-.5)*.7);
 vec3 R=reflect(-V,nn);float F=.05+.95*pow(1.-max(dot(nn,V),0.),5.);vec3 e=textureLod(tE,R,ro*7.).rgb;
 /* the bird shows up in the shiny paint */
 vec3 o=bird-P;float b=dot(o,R);if(b>0.){float d=length(o-R*b);vec3 a1=normalize(wR-wL+1e-4);vec3 q=o-R*b;float dw=length(q-a1*clamp(dot(q,a1),-.55,.55));float k=max(smoothstep(.40+ro*.3,.30-ro*.2,d),smoothstep(.17+ro*.2,.08,dw)*.8);e=mix(e,vec3(1.35,.80,.05),k);}
 float in1=vU.y<2.61&&dot(normalize(P-vec3(P.x,P.y,P.z)),n)<-9.?0.:1.;al=mix(al,texture(tM,P.xz*.9+P.y*.5).rgb*vec3(.9,1.3,.6),ms);
 float s=sunSh(P+n*.03,gl_FragCoord.xy);col=al*(sunC*s*max(dot(nn,sunD),0.)+amb(nn,P,1.)*.85)+e*F*(1.-ms)*(1.-ro*.6)*1.7+sunC*s*(ggx(nn,V,max(ro,.13))*.055+ggx(nn,V,.45)*.012)*(1.-ms);
 float wet=1.-smoothstep(.0,.2,P.y);col*=mix(1.,.6,wet);
 #endif`})),g=3.2;return cw.forEach((E,e)=>{let C=e<0;g=FB(g+(P()-.5)*4.6,2.35,5.7),P()<.12&&(g=dA(2.4,5.6,P()));let t=AB(E),o=g-tD.GAP/2,s=g+tD.GAP/2,n=new CQ(-t.tz,0,t.tx),i=new CQ(t.tx,0,t.tz),I=D[B.reduce((f,a,k)=>a.p.distanceTo(new CQ(t.x,3,t.z))<B[f].p.distanceTo(new CQ(t.x,3,t.z))?k:f,0)],h=new CQ(0,1,0),c=new CQ(0,-1,0),r=(f,a)=>{let k=new S.Mesh(C4(f,a),I);k.name="pipe",w.add(k)};r(Qh(o+2.2).map(f=>({c:new CQ(t.x,o-f[0],t.z),a:c,r:f[1],nr:f[2],na:f[3],l:f[0]})),i);let F=P()<.68,M=F?2.6+P()*2.4:26,j=GB(E)>.02,U=j?(P(),1):P()<.5?-1:1,d=n.clone().multiplyScalar(U).addScaledVector(i,(P()-.5)*.7).setY(.05+P()*.12).normalize(),p=Qh(M).map(f=>({c:new CQ(t.x,s+f[0],t.z),a:h,r:f[1],nr:f[2],na:f[3],l:f[0]}));if(F){let a=new CQ(t.x,s+M,t.z),k=d.clone().setY(0).normalize(),O=a,V=h;for(let Z=1;Z<=12;Z++){let PA=Z/12*Math.PI/2;O=a.clone().addScaledVector(h,Math.sin(PA)*1.45).addScaledVector(k,(1-Math.cos(PA))*1.45),V=h.clone().multiplyScalar(Math.cos(PA)).addScaledVector(k,Math.sin(PA)),p.push({c:O,a:V,r:qB,nr:1,na:0,l:M+PA*1.45})}for(let[Z,PA]of[[.02,qB+.05],[.24,qB+.05],[.26,qB],[4.5,qB],[4.52,qB+.05],[4.74,qB+.05],[4.76,qB],[17,qB]])p.push({c:O.clone().addScaledVector(k,Z),a:k,r:PA,nr:1,na:0,l:M+3+Z})}r(p,i),Q.push({s:E,y:g})}),Q};var iC=(()=>{let w=aB(91),A=[],B=WA/cw.length;for(let P=.578*WA;P<.722*WA;P+=1.55){let Q=XB(P);if(w()>Q*.95)continue;let D=w()<.5?-1:1,g=eB(P,D),E=1.95+w()*(g-1.7),e=(.38+w()*w()*.95)*(E>3?1.25:.85);Math.abs(((P/B+.5)%1+1)%1-.5)*B<2&&E<2.6||A.push({s:P,d:D*E,z:e,y:-.12+w()*.12})}return A})(),ti=(w,A)=>{let B=XB(w);if(B<.02)return 0;let P=.36*B;for(let Q of iC){let D=w-Q.s;if(D<-2||D>8)continue;let g=Math.abs(A-Q.d)-Q.z*.7;P=Math.max(P,B*1.1*(1-$A(0,.5+Math.max(0,D)*.16,g))*(D<0?$A(-1.4,-.5,D):1-$A(2.5,8,D)))}return P},Dh=w=>{let A=.572*WA,B=.728*WA,P=.24,Q=46,D=[],g=[],E=[],e=[],C=Math.round((B-A)/P);for(let n=0;n<=C;n++){let i=dA(A,B,n/C),I=XB(i),h=-eB(i,-1),c=eB(i,1);for(let r=0;r<=Q;r++){let F=dA(h,c,r/Q),M=AB(i,F),j=0;for(let U of iC){let d=i-U.s,p=Math.abs(F-U.d)/U.z;d<-3||d>5||p>2.5||(j+=U.z*(.34*Math.exp(-(((d+U.z*.95)/(U.z*.55))**2)-p*p*.9)-.26*Math.exp(-(((d-U.z*1.2)/(U.z*.8))**2)-p*p*1.4)+.22*Math.exp(-(((d-U.z*2.6)/(U.z*.9))**2)-p*p*.8)))}D.push(M.x,0,M.z),g.push(I*$A(0,1.3,Math.min(F-h,c-F)),j*I,ti(i,F),0),E.push(i-A,F)}}for(let n=0;n<C;n++)for(let i=0;i<Q;i++){let I=n*(Q+1)+i,h=I+Q+1;e.push(I,h,I+1,I+1,h,h+1)}let t=new S.BufferGeometry;t.setAttribute("position",new S.Float32BufferAttribute(D,3)),t.setAttribute("normal",new S.Float32BufferAttribute(new Float32Array(D.length).map((n,i)=>i%3==1?1:0),3)),t.setAttribute("uv",new S.Float32BufferAttribute(E,2)),t.setAttribute("wa",new S.Float32BufferAttribute(g,4)),t.setIndex(e);let o="float hw(vec2 u,vec4 a){float q=vn(u*vec2(.45,.6))*5.;float st=sin(u.x*1.75+q+u.y*.4+sin(t*1.3+u.x*.3)*.5);float h=st*.13+(vn(vec2(u.x*.95-t*2.2,u.y*1.3))-.5)*.42+(vn(vec2(u.x*2.3-t*4.6,u.y*2.6+4.))-.5)*.20;return a.x*(h-.02+a.z*.07)+a.y*a.x*(1.+.25*sin(t*5.+u.x*3.));}",s=new S.Mesh(t,fB({a2c:!0,vs:"attribute vec4 wa;varying vec4 vA;varying vec2 vS;"+o,vm:"vA=wa;vS=uv;float hh=hw(uv,wa);vA.w=hh;p.y=hh;W=vec4(p,1.);",fs:"varying vec4 vA;varying vec2 vS;"+o,fm:`
 #ifndef DEPTH
 if(P.y<.004)discard;vec3 X=dFdx(P),Y=dFdy(P);n=normalize(cross(X,Y));if(n.y<0.)n=-n;float dc=distance(P,cam);
 vec2 e=vec2(.05,0.);vec2 u=vS;float f1=vn(vec2(u.x*3.2-t*7.,u.y*7.)),f3=vn(vec2(u.x*1.2-t*2.4,u.y*2.6+9.));
 float d1=0.,d2=0.;if(dc<24.){d1=vn(vec2(u.x*5.-t*9.+.2,u.y*9.))-vn(vec2(u.x*5.-t*9.-.2,u.y*9.));d2=vn(vec2(u.x*5.-t*9.,u.y*9.+.2))-vn(vec2(u.x*5.-t*9.,u.y*9.-.2));}n=normalize(mix(vec3(0.,1.,0.),n,.75)+vec3(d1,0.,d2)*.9*exp(-dc*.05));
 vec2 wr=vec2(f3-.5,f1-.5);float l1=1.-abs(vn(vec2(u.x*2.1-t*4.4,u.y*5.5)+wr*1.4)*2.-1.),l2=1.-abs(vn(vec2(u.x*5.5-t*11.,u.y*14.)+wr*2.)*2.-1.),l3=.5;if(dc<30.)l3=mix(.5,1.-abs(vn(vec2(u.x*14.-t*28.,u.y*36.)+wr*3.)*2.-1.),exp(-dc*.07));
 float am=clamp(vA.z*.46+vA.w*.75,0.,.60),la=l1*.34+l2*.36+l3*.30;float w=smoothstep(1.-am-.04,1.-am+.24,la)*(.5+.5*l3);
 float s=sunSh(P+vec3(0.,.1,0.),gl_FragCoord.xy),sv=skyVis(P+vec3(0.,.3,0.));vec3 R=reflect(-V,n);float F=.03+.97*pow(1.-max(dot(n,V),0.),5.);
 vec3 wa=vec3(.012,.235,.225)*(skyC*sv*.95+sunC*(.10+.26*s))*(.62+vA.w*1.9);col=mix(wa,mix(gndC*.25,skyC*.9,smoothstep(-.1,.7,R.y))*sv,min(F,.7))+sunC*s*ggx(n,V,.2)*.02;
 vec3 fo=vec3(.84,.91,.93)*(sunC*s*(.10+.17*max(dot(n,sunD),0.))+skyC*sv*.62)*(.55+.35*l2+.25*l3);col=mix(col,fo,w);A=smoothstep(.004,.05,P.y);
 #endif`}));return s.name="bird",s.frustumCulled=!1,w.add(s),s},gh=()=>{let w=aB(8),A=[];for(let B of iC)for(let P=0;P<2;P++)A.push([B.s+.4+w()*1.4,B.d,w()*.35,.55+w()*.5+B.z*.35,.42]);for(let B=.755*WA;B<.935*WA;B+=2.6)A.push([B,-(9+w()*24),.2+w()*.5,3.4+w()*2.6,.3]);for(let B=.045*WA;B<.15*WA;B+=2.2)A.push([B,(w()<.5?-1:1)*(3+w()*5),.3+w()*1.6,2.2+w()*2,.34]);return A};var t4=S.Vector3,SP=w=>w*WA,Go=[[SP(.213),1,1.1,.6],[SP(.247),-1,1.7,.8],[SP(.283),1,.9,.6],[SP(.318),-1,1.5,.8],[SP(.366),-1,1.3,.8],[SP(.383),-1,2.7,1],[SP(.398),-1,1.5,.9],[SP(.4135),-1,5.2,1.3],[SP(.431),-1,1.9,1],[SP(.4445),-1,3.1,1.1],[SP(.4605),-1,1.5,.9]].map(([w,A,B,P])=>{let Q=AB(w,A*(eB(w,A)+.1),0);return{s:w,sd:A,w:B,k:P,x:Q.x,z:Q.z,H:VB(w,A)-1}}),Eh=[.231,.301].map(w=>{let A=WA/cw.length;return(Math.floor(SP(w)/A)+.5)*A}),eh=(w,A,B,P)=>{let Q=ti(B,P);for(let D of Go){let g=Math.hypot(w-D.x,A-D.z)-D.w*.8;Q=Math.max(Q,(1-$A(-.5,3.2+D.k*2.4,g))*1.15)}return Q},Ch=(w,A)=>{let B=0;for(let P of Go)B+=P.w*P.k*2/(6+((w-P.x)**2+(A-P.z)**2)*.035);return Math.min(1,B)},th=w=>{let A=fB({a2c:!0,u:{},vs:"attribute vec4 fa;varying vec4 vF;",vm:"vF=fa;",fs:"varying vec4 vF;float st(vec2 u){return vn(u)*.55+vn(u*vec2(2.3,1.9)+7.)*.3+vn(u*vec2(5.1,3.1)+3.)*.15;}",fm:`
 float x=vF.x,y=vF.y,ed=vF.z,k=vF.w;float v0=sqrt(y*2.2+1.);float fl=(y*.0+v0*2.1)-t*2.6;
 float a=st(vec2(x*2.1,fl*.62)),b=st(vec2(x*5.5+a*1.2,fl*1.35+4.)),c=st(vec2(x*.55+9.,fl*.22));float body=a*.55+b*.45;
 float thin=smoothstep(0.,1.,ed);A=smoothstep(.30,.52,body*.55+thin*.60*k+c*.32-.28*(1.-thin)-.10*smoothstep(2.,22.,y));
 #ifdef DEPTH
 if(A<.55)discard;
 #else
 if(soft<.5)A=step(.5,A);if(A<.08)discard;
 if(dot(n,V)<0.)n=-n;n=normalize(n+vec3(dFdx(b),0.,dFdy(b))*0.+normalize(vec3(sunD.x,.25,sunD.z))*.35);float s=sunSh(P+n*.5,gl_FragCoord.xy);
 float w=smoothstep(.30,.75,body)*(.75+.25*smoothstep(0.,8.,y));vec3 al=mix(vec3(.30,.47,.52),vec3(.90,.95,.98),w);
 col=al*(sunC*s*(max(dot(n,sunD),0.)*.42+.10)+skyC*(.42+.50*skyVis(P)))*(.62+.55*w);
 #endif`});for(let B of Go){let P=Math.max(6,Math.ceil(B.w*4)),Q=70,D=[],g=[],E=[];for(let t=0;t<=P;t++){let o=t/P*2-1,s=B.s+o*B.w,n=VB(s,B.sd)-1,i=NP(s,n,B.sd)+1.1;for(let I=0;I<=Q;I++){let h=dA(n+.32,-.35,I/Q),c=Math.min(NP(s,h,B.sd),NP(s-.5,h,B.sd),NP(s+.5,h,B.sd));i=Math.min(i-.012,c-.28),i=Math.max(i,-.6);let r=1+.18*(1-I/Q)*-1,F=AB(B.s+o*B.w*r,B.sd*(eB(s,B.sd)+i),h);D.push(F.x,h,F.z),g.push(o*B.w+B.s%50,n-h,(1-Math.abs(o))*B.w*1.3,B.k)}}for(let t=0;t<P;t++)for(let o=0;o<Q;o++){let s=t*(Q+1)+o,n=s+Q+1;E.push(s,n,s+1,s+1,n,n+1)}let e=new S.BufferGeometry;e.setAttribute("position",new S.Float32BufferAttribute(D,3)),e.setAttribute("uv",new S.Float32BufferAttribute(new Float32Array(D.length/3*2),2)),e.setAttribute("fa",new S.Float32BufferAttribute(g,4)),e.setIndex(E),e.computeVertexNormals();let C=new S.Mesh(e,A);C.name="falls",w.add(C)}},oh=(w,A=[])=>{let B=new S.Scene,P=aB(5),Q=[],D=[];for(let n of Go){let i=Math.round(5+n.w*4.2);for(let I=0;I<i;I++){let h=n.s+(P()*2-1)*n.w*1.15,c=AB(h,n.sd*(eB(h,n.sd)-P()*(1.2+n.k*2.4)),0);Q.push(c.x,P()*P()*(n.k>.95?5.5:2.4),c.z,1.3+P()*1.6+n.k*n.k*1.6),D.push(P(),n.k)}}for(let[n,i,I,h,c]of A){let r=AB(n,i);Q.push(r.x,I,r.z,h),D.push(P(),c)}let g=new S.InstancedBufferGeometry,E=new S.PlaneGeometry(1,1);g.index=E.index,g.setAttribute("position",E.attributes.position),g.setAttribute("uv",E.attributes.uv),g.setAttribute("o",new S.InstancedBufferAttribute(new Float32Array(Q),4)),g.setAttribute("z",new S.InstancedBufferAttribute(new Float32Array(D),2)),g.instanceCount=D.length/2;let e="uniform sampler2D tD;uniform vec2 nf,px;varying vec3 P;varying float vz;float gap(){vec2 u=gl_FragCoord.xy*px;float z=texture(tD,u).x*2.-1.;float d=2.*nf.x*nf.y/(nf.y+nf.x-z*(nf.y-nf.x));return d-vz;}",C=new S.ShaderMaterial({uniforms:w.u,transparent:!0,depthTest:!1,depthWrite:!1,vertexShader:LQ+"attribute vec4 o;attribute vec2 z;varying vec3 P;varying float vz,vL,vA;varying vec2 q,vR;void main(){float a=fract(t*(.10+.07*z.x)+z.x*7.);vec3 c=o.xyz+vec3(sin(z.x*40.)*a*1.8,a*(1.2+o.w*.55),cos(z.x*31.)*a*1.8);float s=o.w*(.7+a*1.1);vec3 rt=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]),up=vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1]);float g=z.x*6.+a*.8;vec2 p=mat2(cos(g),-sin(g),sin(g),cos(g))*position.xy;q=position.xy*2.;vR=vec2(z.x*17.,a);P=c+(rt*p.x+up*p.y)*s*2.;vec4 v=viewMatrix*vec4(P,1.);vz=-v.z;float dc=distance(c,cam);vA=sin(a*3.1416)*smoothstep(1.+o.w*.9,6.+o.w*3.2,dc)*(1.-smoothstep(85.,120.,dc))*z.y;vL=shade1(c+vec3(0.,1.,0.))*.75+.25*skyVis(c);gl_Position=vA<.003?vec4(0.,0.,9.,1.):projectionMatrix*v;}",fragmentShader:LQ+e+"varying float vL,vA;varying vec2 q,vR;void main(){float r=dot(q,q);if(r>1.)discard;float n=vn(q*2.2+vR.x)*.6+vn(q*5.+vR.x*2.+vR.y*2.)*.4;float a=(1.-r)*(1.-r)*smoothstep(.18,.85,n)*vA*.20*smoothstep(0.,1.4,gap())*smoothstep(-.6,.9,P.y);gl_FragColor=vec4(skyC*.62+sunC*vL*.17,a);}"}),t=new S.Mesh(g,C);t.frustumCulled=!1,B.add(t);let o=AB(SP(.428),-13,0),s=new S.Mesh(new S.PlaneGeometry(44,24),new S.ShaderMaterial({uniforms:{...w.u,ctr:{value:new t4(o.x,-1.5,o.z)}},transparent:!0,depthTest:!1,depthWrite:!1,vertexShader:LQ+"uniform vec3 ctr;varying vec3 P;varying float vz,vA;varying vec2 q;void main(){float d=distance(cam.xz,ctr.xz);vec3 f=normalize(vec3(cam.x-ctr.x,0.,cam.z-ctr.z)),r=vec3(f.z,0.,-f.x),c2=vec3(cam.x,ctr.y,cam.z)-f*min(d,36.);c2.y=ctr.y;q=vec2(position.x,position.y+12.);P=c2+r*q.x+vec3(0.,q.y,0.);vA=smoothstep(12.,26.,d)*(1.-smoothstep(66.,90.,d));vec4 v=viewMatrix*vec4(P,1.);vz=-v.z;gl_Position=projectionMatrix*v;}",fragmentShader:LQ+e+"varying float vA;varying vec2 q;vec3 sp(float x){return clamp(vec3(smoothstep(.45,.95,x)+.35*smoothstep(.22,.0,x),1.-abs(x-.56)*3.1,1.-abs(x-.25)*3.4),0.,1.)*smoothstep(0.,.12,x)*smoothstep(1.,.86,x);}void main(){float r=length(q);vec3 c=sp((r-12.2)/1.9)+sp(1.-(r-16.6)/2.6)*.32;float n=.65+.5*vn(q*.35+t*.15);float a=clamp(max(c.r,max(c.g,c.b)),0.,1.);gl_FragColor=vec4(c/max(a,.05)*1.15,a*n*vA*.62*smoothstep(-12.,-5.,gap())*smoothstep(-.1,3.,P.y));}"}));s.frustumCulled=!1,B.add(s),w.mist=B};var o4=44,oD=Math.round(WA/o4),sh=WA/oD,nh="float cau(vec2 p){float r=0.;mat2 m=mat2(.8,-.6,.6,.8);vec2 q=p;float a=1e3;for(int i=0;i<3;i++){q=m*q*1.27+vec2(t*.35,-t*.27)*(i==1?-1.:1.);vec2 g=fract(q)-.5,w=.35*vec2(sin(t*.9+q.y*3.),cos(t*.8+q.x*3.));a=min(a,length(g+w*.6));}return pow(clamp(a*1.75,0.,1.),4.)*2.6;}",s4=()=>fB({u:{tP:sB.peb,tPn:sB.pebn,tM:sB.moss,tMn:sB.mossn,tR:sB.rock,tRn:sB.rockn},vs:"attribute float e;varying float vE;",vm:"vE=e;",fs:"varying float vE;uniform sampler2D tP,tPn,tM,tMn,tR,tRn;"+CD+nh,fm:`
 #ifndef DEPTH
 vec2 q=P.xz;float big=vn(q*.35),mid=vn(q*1.7);
 float bank=smoothstep(.25,1.5,vE+(mid-.5)*1.3+(big-.5)*.8);
 vec4 pn=texture(tPn,q*.42),mn=texture(tMn,q*.47);vec3 pc=mix(texture(tP,q*.42).rgb,texture(tP,q.yx*.19).rgb,.28),mc=mix(texture(tM,q*.47).rgb,texture(tM,q.yx*.13+.3).rgb,.4);
 mc*=mix(vec3(.75,.8,.7),vec3(1.35,1.3,.95),big);
 vec3 al=mix(pc,mc*1.25,bank);vec3 nt=mix(vec3(pn.rg*2.-1.,1.),vec3((mn.rg*2.-1.)*.8,1.),bank);vec3 nn=normalize(n+vec3(nt.x,0.,-nt.y)*.8);float ao=mix(pn.b*.6+.4,mn.b*.55+.45,bank);
 float st=smoothstep(.62,.45,n.y);if(st>0.){vec3 w=triW(n);al=mix(al,tri(tR,P*.22,w).rgb,st);nn=normalize(mix(nn,triN(tRn,P*.22,w,n,.8),st));}
 float wet=1.-smoothstep(-.02,.3,P.y+(mid-.5)*.12);al*=mix(1.,.5,wet);
 float s=sunSh(P,gl_FragCoord.xy);vec3 L=sunC*s*max(dot(nn,sunD),0.);
 if(P.y<0.){al=mix(al,vec3(.30,.34,.24),.18+.2*big);L*=.45+cau(P.xz*.9)*exp(P.y*.35);}
 col=al*(L+amb(nn,P,ao))+sunC*s*ggx(nn,V,mix(.75,.28,wet))*.04*wet;
 #endif`}),n4=(w,A,B,P)=>{let Q=Math.ceil((A-w)/B),D=P.length,g=[],E=[],e=[],C=[];for(let o=0;o<=Q;o++){let s=dA(w,A,o/Q);for(let n of P){let i=ZB(s,n),I=AB(s,n,i),h=.25,c=(ZB(s+h,n)-ZB(s-h,n))/(2*h),r=(ZB(s,n+h)-ZB(s,n-h))/(2*h);g.push(I.x,i,I.z);let F=-c*I.tx+r*I.tz,M=-c*I.tz-r*I.tx,j=Math.hypot(F,1,M);E.push(F/j,1/j,M/j),e.push(Math.abs(n)-eB(s,n<0?-1:1))}}for(let o=0;o<Q;o++)for(let s=0;s<D-1;s++){let n=o*D+s,i=n+D;C.push(n,i,n+1,n+1,i,i+1)}let t=new S.BufferGeometry;return t.setAttribute("position",new S.Float32BufferAttribute(g,3)),t.setAttribute("normal",new S.Float32BufferAttribute(E,3)),t.setAttribute("uv",new S.Float32BufferAttribute(new Float32Array(g.length/3*2),2)),t.setAttribute("e",new S.Float32BufferAttribute(e,1)),t.setIndex(C),t},ih=w=>{let A=[];for(let P=-61.5;P<=40;){A.push(P);let Q=Math.abs(P);P+=Q<11?.5:Q<20?1.2:Q<38?3:Q<47&&P<0?1.6:3.5}let B=s4();for(let P=0;P<oD;P++){let Q=new S.Mesh(n4(P*sh,(P+1)*sh,.7,A),B);Q.name="land",w.add(Q)}for(let P of[-1,1]){let Q=[],D=[],g=[],E=P<0?10:16,e=260;for(let s=0;s<=e;s++){let n=s/e*WA,i=P<0?61:39.5,I=P<0?GB(n):0,h=AB(n,P*i),c=ZB(n,P*i),r=Math.hypot(h.x,h.z)<Math.hypot(AB(n).x,AB(n).z);for(let F=0;F<E;F++){let M=F/(E-1),j,U,d;if(r)j=h.x*(1-M),U=h.z*(1-M),d=dA(c,13,$A(0,.6,M))+fQ(j*.06,U*.06)*5*$A(0,.2,M)-1;else{let p=1+M*M*1.2;j=h.x*p,U=h.z*p,d=c+(M*12+(fQ(j*.03,U*.03)-.45)*26*$A(0,.4,M))*(1-.6*I),d=Math.max(d,Math.min(c,1)+M*6)}Q.push(j,d-.05,U),D.push(9)}}for(let s=0;s<e;s++)for(let n=0;n<E-1;n++){let i=s*E+n,I=i+E;g.push(i,I,i+1,i+1,I,I+1)}let C=new S.BufferGeometry;C.setAttribute("position",new S.Float32BufferAttribute(Q,3)),C.setAttribute("uv",new S.Float32BufferAttribute(new Float32Array(Q.length/3*2),2)),C.setAttribute("e",new S.Float32BufferAttribute(D,1)),C.setIndex(g),C.computeVertexNormals();let t=C.attributes.normal;for(let s=0;s<t.count;s++)t.getY(s)<0&&t.setXYZ(s,-t.getX(s),-t.getY(s),-t.getZ(s));let o=new S.Mesh(C,B);o.name="land",w.add(o)}{let D=[],g=[];for(let t=0;t<=420;t++){let o=t/420*XA;for(let s=0;s<46;s++){let n=s/45,i=250+n*620,I=Math.cos(o)*i,h=Math.sin(o)*i,c=Math.cos(o)*3,r=Math.sin(o)*3,F=0,M=.55,j=I*.0038+9,U=h*.0038;for(let a=0;a<6;a++){let k=1-Math.abs(JB(j,U)*2-1);F+=k*k*M,j=j*2.1+3,U=U*2.1+1,M*=.42}let d=Math.atan2(Math.sin(o-.12),Math.cos(o-.12)),p=Math.exp(-((d/.62)**2)),f=(.45+.75*JB(c*1.1+5,r*1.1+5))*(1+.55*p)+.22*p;D.push(I,(s?8:-25)+$A(.05,.75,n)*(F*300*f+45*f)*(1-.35*$A(.75,1,n))+fQ(I*.02,h*.02)*16,h)}}for(let t=0;t<420;t++)for(let o=0;o<45;o++){let s=t*46+o,n=s+46;g.push(s,n,s+1,s+1,n,n+1)}let E=new S.BufferGeometry;E.setAttribute("position",new S.Float32BufferAttribute(D,3)),E.setAttribute("uv",new S.Float32BufferAttribute(new Float32Array(D.length/3*2),2)),E.setIndex(g),E.computeVertexNormals();let e=E.attributes.normal;for(let t=0;t<e.count;t++)e.getY(t)<0&&e.setXYZ(t,-e.getX(t),-e.getY(t),-e.getZ(t));let C=new S.Mesh(E,fB({u:{tR:sB.rock,tRn:sB.rockn},fs:"uniform sampler2D tR,tRn;"+CD,fm:`
 #ifndef DEPTH
 vec3 w=triW(n);n=triN(tRn,P*.016,w,n,1.1);n=triN(tRn,P*.05,w,n,.6);vec3 al=tri(tR,P*.02,w).rgb*vec3(.95,1.,1.1);float nz=vn(P.xz*.05)+vn(P.xz*.21)*.5;
 al=mix(al,vec3(.075,.14,.04)*(.6+nz*.6),smoothstep(120.,55.,P.y+nz*40.)*smoothstep(.35,.6,n.y));float sn=smoothstep(95.,175.,P.y+nz*46.)*smoothstep(.42,.68,n.y);al=mix(al,vec3(.86,.9,.97),sn);
 col=al*(sunC*max(dot(n,sunD),0.)+mix(gndC,skyC,n.y*.5+.5)*.8);
 #endif`}));C.name="far",w.add(C)}return B};var i4=()=>fB({u:{tR:sB.rock,tRn:sB.rockn,tM:sB.moss,tMn:sB.mossn},fs:"uniform sampler2D tR,tRn,tM,tMn;"+CD,fm:`
 #ifndef DEPTH
 vec3 w=triW(n),n0=n;float far=smoothstep(30.,75.,distance(P,cam));vec3 a1=tri(tR,P*.17,w).rgb,a2=tri(tR,P.zxy*.47+.3,w.zxy).rgb;vec4 r1=tri(tRn,P*.17,w);float cv=r1.b;vec3 al=mix(a1,a1*a2*3.2,.55);
 float big=vn(P.xz*.09+P.y*.05),band=vn(vec2(P.y*.75+big*3.,big*4.));al*=mix(vec3(.70,.72,.76),vec3(1.28,1.18,1.02),band*.6+big*.5);
 vec3 n1=triN(tRn,P*.17,w,n,1.25);n1=triN(tRn,P*.47,w,n1,.8*(1.-far*.6));if(far<.9)n1=triN(tRn,P*1.5,w,n1,.35*(1.-far));
 float ms=smoothstep(.40,.72,n1.y+(vn(P.xz*.9+P.y*.8)-.5)*.9+(.5-cv)*.35);float dr=smoothstep(.60,.80,vn(vec2(dot(P.xz,vec2(.8,.6))*.8,P.y*.05)))*.5;
 al=mix(al,tri(tM,P*.6,w).rgb*vec3(1.2,1.5,.7),max(ms,dr*.7));n=normalize(mix(n1,triN(tMn,P*.6,w,n0,.9),ms));
 float wet=max(1.-smoothstep(.05,.7,P.y+vn(P.xz*2.)*.3),dr);al*=mix(1.,.55,wet);float s=sunSh(P+n0*.12,gl_FragCoord.xy);
 col=al*(sunC*s*max(dot(n,sunD),0.)+amb(n,P,cv*.7+.42)*1.12+vec3(.35,.32,.2)*skyVis(P)*max(-n.y*.5+.5,0.))+sunC*s*ggx(n,V,mix(.7,.3,wet))*.05*(wet+.1);
 #endif`}),ch=(w,A)=>{let B=i4(),P=.145*WA,Q=.502*WA,D=.42,g=22,E=(e,C,t)=>{let o=[],s=e.length/3/C;for(let I=0;I<s-1;I++)for(let h=0;h<C-1;h++){let c=I*C+h,r=c+C;t?o.push(c,c+1,r,r,c+1,r+1):o.push(c,r,c+1,c+1,r,r+1)}let n=new S.BufferGeometry;n.setAttribute("position",new S.Float32BufferAttribute(e,3)),n.setAttribute("uv",new S.Float32BufferAttribute(new Float32Array(e.length/3*2),2)),n.setIndex(o),n.computeVertexNormals();let i=new S.Mesh(n,B);return i.name="wall",w.add(i),i};for(let e of[-1,1])for(let C=P;C<Q;C+=g){let t=0;for(let i=C;i<=C+g;i+=3)t=Math.max(t,VB(i,e));if(t<.6)continue;let o=[],s=64,n=Math.round(g/D);for(let i=0;i<=n;i++){let I=C+i/n*g,h=VB(I,e)-1;for(let c=0;c<s;c++){let r,F;if(c<s-5)r=dA(-1.1,h,Math.pow(c/(s-6),1.12)),F=eB(I,e)+NP(I,r,e);else{let j=c-(s-6);F=eB(I,e)+NP(I,h,e)+[0,.5,1.2,2.1,3.2,4.4][j],r=h+[0,.22,.3,.25,.1,-.9][j]+(JB(I*1.1,j*.7)-.5)*.35}let M=AB(I,e*F,r);o.push(M.x,r,M.z)}}E(o,s,e>0)}A.forEach((e,C)=>{let t=[],n=eB(e,-1)+3.5,i=eB(e,1)+3.5;for(let I=0;I<=70;I++){let h=I/70,c=Math.PI*h,r=dA(-n,i,.5-.5*Math.cos(c)*1),F=dA(6.5,12.4,Math.pow(Math.sin(c),.75));for(let M=0;M<26;M++){let j=M/25*XA,U=Math.cos(j),d=Math.sin(j),p=(fQ(h*9+C*7,U*1.4+d*1.7+5,4)-.45)*2+(JB(h*22+C*3,Math.round(j*2.2))-.5)*.7,f=1.55+1.9*Math.pow(Math.abs(h-.5)*2,2.2)+p*.75,a=d<0?.78:1.05,k=F+d*f*a+(d<0?.35:0),O=r+d*f*Math.cos(c)*-.55,V=e+U*f*1.15,Z=AB(V,O,k);t.push(Z.x,k,Z.z)}}for(let I=0;I<=70;I++)for(let h=0;h<3;h++)t[(I*26+26-1)*3+h]=t[I*26*3+h];E(t,26,!0)})},c4=(w,A,B)=>{let P=aB(w),Q=new S.IcosahedronGeometry(1,B),D=Q.attributes.position,g=[];for(let s=0;s<17;s++){let n=P()*XA,i=P()*2-1,I=Math.sqrt(1-i*i);g.push([Math.cos(n)*I,i*.9,Math.sin(n)*I,.5+P()*.36])}let E=w*7.3;for(let s=0;s<D.count;s++){let n=D.getX(s),i=D.getY(s),I=D.getZ(s);for(let M of g){let j=n*M[0]+i*M[1]+I*M[2]-M[3];j>0&&(n-=M[0]*j*.94,i-=M[1]*j*.94,I-=M[2]*j*.94)}let h=fQ(n*2+E+i,I*2+i*1.7,4)-.47,c=fQ(n*7+E,I*7+i*6,3)-.44,r=Math.abs(((i*3.2+h*1.5)%1+1)%1-.5)-.25,F=1+h*.42+c*.13+r*.1;D.setXYZ(s,n*F,i*F*A,I*F)}let e=new Map,C=[],t=[];for(let s=0;s<D.count;s++){let n=[D.getX(s),D.getY(s),D.getZ(s)].map(i=>i.toFixed(4)).join();e.has(n)||(e.set(n,t.length/3),t.push(D.getX(s),D.getY(s),D.getZ(s))),C.push(e.get(n))}let o=new S.BufferGeometry;return o.setAttribute("position",new S.Float32BufferAttribute(t,3)),o.setAttribute("uv",new S.Float32BufferAttribute(new Float32Array(t.length/3*2),2)),o.setIndex(C),o.computeVertexNormals(),o},h4=()=>fB({u:{tR:sB.rock,tRn:sB.rockn,tM:sB.moss,tMn:sB.mossn},fs:"uniform sampler2D tR,tRn,tM,tMn;"+CD+nh,fm:`
 #ifndef DEPTH
 vec3 w=triW(n),n0=n;vec3 al=tri(tR,P*.33,w).rgb;float cv=tri(tRn,P*.33,w).b;vec3 n1=triN(tRn,P*.33,w,n,.9);if(distance(P,cam)<22.)n1=triN(tRn,P*1.3,w,n1,.4);
 float ms=smoothstep(.35,.8,n1.y+(vn(P.xz*1.4+P.y)-.5)*1.1+(.5-cv)*.5)*smoothstep(.12,.5,P.y);al=mix(al,tri(tM,P*.8,w).rgb*vec3(1.15,1.45,.7),ms);n=normalize(mix(n1,triN(tMn,P*.8,w,n0,.9),ms));
 float wet=1.-smoothstep(.02,.28,P.y+vn(P.xz*3.)*.1);al*=mix(1.,.42,wet);float s=sunSh(P,gl_FragCoord.xy);vec3 L=sunC*s*max(dot(n,sunD),0.);if(P.y<0.)L*=.45+cau(P.xz*.9);
 col=al*(L+amb(n,P,cv*.6+.5))+sunC*s*ggx(n,V,mix(.7,.25,wet))*.05*(wet+.12);
 #endif`}),hh=(w,A)=>{let B=aB(11),P=[9,3].flatMap(o=>[1,2,3,4,5].map(s=>c4(s,s>3?.62:.85,o))),Q=h4(),D=[],g=(o,s,n,i,I=B()*XA,h=1)=>D.push({s:o,d:s,sc:n,y:i,ry:I,sy:h,k:B()*5|0});for(let o=0;o<WA;o+=.62){let s=B()<.5?-1:1,n=eB(o,s);if(B()<.8){let i=.1+B()*B()*.55;g(o,s*(n+(B()-.55)*1.5),i,null)}B()<.1&&g(o,s*(n-.4-B()*1.6),.35+B()*.6,null),VB(o,s)>3?B()<.42&&g(o,s*(n+.1+B()*1.1),.4+B()*.95,null):B()<.1&&g(o,s*(n+1.5+B()*9),.4+B()*1.1,null)}for(let o=5;o<WA;o+=9+B()*15)for(let s of[-1,1])if(B()<.42&&VB(o,s)<1){let n=2+B()*4|0,i=eB(o,s)+5.5+B()*5;for(let I=0;I<n;I++){let h=1.7+B()*2.6;g(o+(B()-.5)*7,s*(i+B()*4),h,null,void 0,1+B()*.8)}}for(let o of iC)g(o.s,o.d,o.z*1.15,o.y,void 0,1.05);for(let o=.58*WA;o<.72*WA;o+=1.5)for(let s of[-1,1])B()<.6&&g(o,s*(eB(o,s)+B()*1.3),.6+B()*1,null);for(let[o,s]of[[.8,-15],[.838,-23],[.868,-13.5],[.893,-20]])for(let n=0;n<9;n++){let i=B()*XA,I=B()*3.2;g(o*WA+Math.cos(i)*I*1.4,s+Math.sin(i)*I,(1.9-I*.42)*(.8+B()*.5),-.15+B()*.15)}for(let o of A)for(let s=0;s<9;s++){let n=s/9*XA+B();g(o+Math.cos(n)*(.95+B()*.35),Math.sin(n)*(.95+B()*.35),.32+B()*.3,-.22+B()*.12)}let E={};for(let o of D){let s=Math.floor((o.s/WA%1+1)%1*oD)%oD;(E[s+"_"+(o.k+(o.sc<.85?5:0))]??=[]).push(o)}let e=new S.Matrix4,C=new S.Quaternion,t=new S.Euler;for(let o in E){let s=E[o],n=new S.InstancedMesh(P[+o.split("_")[1]],Q,s.length);s.forEach((I,h)=>{let c=I.y??ZB(I.s,I.d)+I.sc*.12,r=AB(I.s,I.d,c);t.set((B()-.5)*.5,I.ry,(B()-.5)*.5),e.compose(new S.Vector3(r.x,c,r.z),C.setFromEuler(t),new S.Vector3(I.sc*(.85+B()*.4),I.sc*I.sy*(.75+B()*.4),I.sc*(.85+B()*.4))),n.setMatrixAt(h,e)}),n.computeBoundingSphere();let i=+o.split("_")[1];if(n.userData.small=i>4,n.name="rock",w.add(n),i<5){let I=new S.InstancedMesh(P[i+5],Q,s.length);I.instanceMatrix=n.instanceMatrix,I.boundingSphere=n.boundingSphere,I.name="rock",I.userData.low=1,I.visible=!1,n.userData.lo=I,w.add(I)}}},oi="uniform sampler2D tSky;vec3 sky(vec3 d){return textureLod(tSky,vec2(atan(d.z,d.x)/6.28318+.5,asin(clamp(d.y,-1.,1.))/3.14159+.5),0.).rgb;}",Ih=w=>{let A=new S.WebGLRenderTarget(3072,1536,{type:S.HalfFloatType,depthBuffer:!1,wrapS:S.RepeatWrapping}),B=new S.ShaderMaterial({uniforms:zg(),vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 v;uniform vec3 sunD,sunC;
 float h(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}float n(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z);}
 float den(vec3 p,int o){float y=(p.y-1.3)/1.7;if(y<0.||y>1.)return 0.;float b=n(p*.42+vec3(3.,0.,8.))*.65+n(p*.95)*.35;float f=0.,a=.5;vec3 q=p*2.1;for(int i=0;i<o;i++){f+=a*n(q);q=q*2.17+1.3;a*=.5;}float c=b-.605-y*.2+smoothstep(0.,.14,y)*.05;return clamp((c+(f-.5)*.42)*5.,0.,1.)*smoothstep(0.,.1,y);}
 void main(){float a=(v.x-.5)*6.28318,e=(v.y-.5)*3.14159;vec3 d=vec3(cos(a)*cos(e),sin(e),sin(a)*cos(e));float y=max(d.y,0.),s=max(dot(d,sunD),0.);vec3 c=mix(vec3(.62,.84,.98),vec3(.10,.30,.78),pow(y,.52))*1.15;c+=vec3(1.,.85,.6)*(pow(s,6.)*.25+pow(s,60.)*.5)+vec3(60.,50.,36.)*smoothstep(.9994,.9998,s);
 if(d.y>.02){float t0=1.3/d.y,t1=min(3./d.y,t0+9.);float T=1.;vec3 L=vec3(0.);int S=56;float st=(t1-t0)/float(S);float j=h(vec3(gl_FragCoord.xy,1.));for(int i=0;i<S;i++){vec3 p=d*(t0+(float(i)+j)*st);float k=den(p,5);if(k>.01){float o=0.;for(int l=1;l<6;l++)o+=den(p+sunD*float(l)*.13,3)*.13;float hh=(p.y-1.3)/1.7;vec3 li=vec3(3.6,3.3,2.9)*(exp(-o*5.5)*.8+exp(-o*1.4)*.22)*(.7+.9*pow(s,8.))+mix(vec3(.55,.68,.85),vec3(.9,1.05,1.25),hh);float x=exp(-k*st*7.);L+=T*(1.-x)*li*.62;T*=x;if(T<.01)break;}}
 float fa=smoothstep(.03,.2,d.y);c=mix(c,c*T+L,fa);}gl_FragColor=vec4(c,1.);}`,depthTest:!1});return tQ(w,B,A),A.texture.wrapS=S.RepeatWrapping,CB.tSky={value:A.texture},A},rh=new S.Scene,I4=new S.Camera,si=new S.Mesh(new S.PlaneGeometry(2,2));si.frustumCulled=!1;rh.add(si);var tQ=(w,A,B)=>{si.material=A,w.setRenderTarget(B),w.render(rh,I4)},Fh=w=>{let A=new S.Mesh(new S.SphereGeometry(1400,32,16),new S.ShaderMaterial({uniforms:zg({tSky:CB.tSky}),side:S.DoubleSide,depthWrite:!1,vertexShader:"varying vec3 d;uniform vec3 cam;void main(){d=position;gl_Position=projectionMatrix*viewMatrix*vec4(position+cam,1.);}",fragmentShader:"varying vec3 d;"+oi+"void main(){gl_FragColor=vec4(sky(normalize(d)),1.);}"}));A.renderOrder=9,A.frustumCulled=!1,A.name="sky",w.add(A)};var r4=S.Vector3,LA=(w,A,B)=>new r4(w,A,B),cC=(w={})=>fB({a2c:!0,def:w,u:w.JUN?{tL:sB.jlf,tLn:sB.jlfn}:{tL:sB.leaf,tLn:sB.leafn},vs:`attribute vec3 x;varying vec3 vX;varying vec4 vT;
#ifdef USE_INSTANCING
attribute vec4 ic;
#endif
`,vm:`vX=x;vT=vec4(1.);
 #ifdef USE_INSTANCING
 vT=ic;
 #ifdef COVER
 vX.x=ic.w;vec3 o=M[3].xyz;
 #ifndef DEPTH
 p*=1.-smoothstep(COVER*.72,COVER,distance(o.xz,cam.xz));
 #endif
 #endif
 #endif
 W=M*vec4(p,1.);float q=dot(W.xz,vec2(.31,.23));W.xyz+=vec3(sin(t*1.25+q)+.45*sin(t*3.7+q*3.1+x.x+p.y*2.),.25*sin(t*2.9+q*2.),cos(t*1.05+q*1.3)*.7+.3*sin(t*4.3+q*4.))*x.y*.075;`,fs:"varying vec3 vX;varying vec4 vT;uniform sampler2D tL,tLn;",fm:`
 vec2 cu=clamp(vU,.004,.996);float ce=floor(vX.x+.5);
 #ifdef JUN
 vec2 au=(vec2(mod(ce,2.),1.-floor(ce/2.))+cu)*.5;
 #else
 vec2 au=(vec2(mod(ce,4.),3.-floor(ce/4.))+cu)*.25;
 #endif
 vec4 T=texture(tL,au);
 vec2 dl=fwidth(vU)*1024.;float lod=max(0.,log2(max(dl.x,dl.y)));float a=T.a*(1.+min(lod,5.)*.17);
 #ifdef DEPTH
 if(a<.45)discard;
 #else
 float near=distance(cam,P);if(near<.9)discard;
 #if !defined(JUN)&&!defined(COVER)
 if(near<lfR&&(ce<4.5||ce>13.5)&&smoothstep(lfR-1.7,lfR-.1,near)<=hash(gl_FragCoord.xy+.5))discard;
 #endif
 if(soft>.5){a=(a-.42)/max(fwidth(a),.06)+.5;if(a<.06)discard;A=clamp(a,0.,1.);}else if(a<.45)discard;
 vec3 al=T.rgb*vT.rgb;vec3 X=dFdx(P),Y=dFdy(P);vec2 ux=dFdx(vU),uy=dFdy(vU);vec3 fn=normalize(cross(X,Y));if(dot(fn,V)<0.)fn=-fn;vec3 tg=normalize(X*uy.y-Y*ux.y),bt=normalize(Y*ux.x-X*uy.x);float dt=ux.x*uy.y-ux.y*uy.x;if(dt<0.){tg=-tg;bt=-bt;}
 vec2 nx=near<38.?texture(tLn,au).rg*2.-1.:vec2(0.);vec3 nf=normalize(n*.85+fn*.45+tg*nx.x*.95+bt*nx.y*.95);
 /* seen from close by: fine cells, bumps and an uneven waxy shine */
 float cl=smoothstep(9.,1.8,near),gl=0.;if(cl>.01){vec2 q=cu*
 #ifdef JUN
 1.9
 #else
 1.
 #endif
 ;float a1=vn(q*420.),a2=vn(q*170.+7.),a3=vn(q*38.+3.);al*=1.+cl*((a1-.5)*.20+(a2-.5)*.22+(a3-.5)*.26);al=mix(al,al*vec3(1.35,1.05,.6),cl*.35*smoothstep(.60,.85,a3));nf=normalize(nf+cl*.22*(tg*(a1+a2-1.)+bt*(vn(q*420.+31.)+vn(q*170.+19.)-1.)));gl=cl*(.55+.9*a2);}
 float s=sunSh(P+n*.05,gl_FragCoord.xy);float ndl=dot(nf,sunD),d=max(ndl,0.)*.85+.08,tr=max(-dot(nf,sunD)*.5+.35,0.)*.55+pow(max(dot(-V,sunD),0.),4.)*.8;
 vec3 tc=al*vec3(1.35,1.45,.42)+al*al*vec3(.6,.9,0.);
 #ifdef JUN
 if(ce>2.5&&al.r>al.g)tc=al*.9;
 #else
 if(ce>7.5&&ce<12.5&&vU.y>.3)tc=al*.9;
 #endif
 
 col=al*amb(nf,P,vX.z)+sunC*s*(al*d+tc*tr)*mix(.45,1.,vX.z)+al*vec3(.35,.5,.12)*vX.z*skyVis(P)*.35+sunC*s*(ggx(nf,V,.42)*.022+gl*ggx(nf,V,.27)*.020)+gl*skyC*skyVis(P)*max(nf.y*.5+.5,0.)*(.010+.045*pow(1.-max(dot(nf,V),0.),4.))*vX.z;
 #endif`}),F4=()=>fB({u:{tB:sB.bark,tBn:sB.barkn,tM:sB.moss},fs:"uniform sampler2D tB,tBn,tM;",fm:`
 #ifndef DEPTH
 if(distance(cam,P)<.7)discard;
 vec2 u=vU;vec3 al=texture(tB,u).rgb;vec3 bn=texture(tBn,u).rgb;vec3 tg=normalize(cross(vec3(0.,1.,.01),n)),bt=cross(n,tg);vec3 n0=n;n=normalize(n+(tg*(bn.x*2.-1.)+bt*(bn.y*2.-1.))*1.1);
 float ms=smoothstep(.45,.85,vn(P.xz*1.1+P.y*.9)*.6+vn(P.zy*4.)*.35+n0.y*.45+.28*smoothstep(4.,0.,P.y)+(bn.b-.5)*.4);al=mix(al,texture(tM,u*1.3).rgb*vec3(1.1,1.35,.7),ms);
 float s=sunSh(P+n0*.05,gl_FragCoord.xy);col=al*(sunC*s*max(dot(n,sunD),0.)+amb(n,P,bn.b*.6+.45));
 #endif`}),sP=class w{constructor(){this.p=[],this.n=[],this.u=[],this.x=[],this.i=[],this.k=[],this.c=[]}low(A,B){let P=new w;return this.k.forEach(([Q,D],g)=>{if(g%A)return;let E=P.p.length/3,e=[0,1,2].map(C=>(this.p[Q*3+C]+this.p[(Q+D*2)*3+C])/2);for(let C of[0,D])for(let t of[0,1]){let o=Q+C*2+t;for(let s=0;s<3;s++)P.p.push(e[s]+(this.p[o*3+s]-e[s])*B);P.n.push(...this.n.slice(o*3,o*3+3)),P.u.push(t,C/D),P.x.push(...this.x.slice(o*3,o*3+3))}P.i.push(E,E+1,E+2,E+2,E+1,E+3)}),P.geo()}add(A,B,P,Q,D,g,E,e,C,t=2,o=0,s=.15){let n=this.p.length/3,i=g;this.k.push([n,t]),this.c.push(A.x,A.y,A.z,B.x*Q,B.y*Q,B.z*Q,P.x*D,P.y*D,P.z*D,g,o*Q,e,C,E.x,E.y,E.z,s);for(let I=0;I<=t;I++){let h=I/t,c=A.y+B.y*Q*h-o*h*h*Q;for(let r of[-.5,.5])this.p.push(A.x+B.x*Q*h+P.x*D*r,c+P.y*D*r,A.z+B.z*Q*h+P.z*D*r),this.n.push(E.x,E.y,E.z),this.u.push(r+.5,h),this.x.push(i,e*(s+h),C);if(I<t){let r=n+I*2;this.i.push(r,r+1,r+2,r+2,r+1,r+3)}}}fold(A,B,P,Q,D,g,E,e,C,t=6,o=0,s=.05,n=.3,i=.03,I=.3){let h=this.p.length/3,c=LA().crossVectors(B,P).normalize();c.y<0&&c.negate(),this.k.push([h,t*1.5]);for(let r=0;r<=t;r++){let F=r/t,M=A.y+B.y*Q*F-o*F*F*Q,j=I*F*F,U=Math.cos(j),d=Math.sin(j);for(let p of[-.5,0,.5]){let f=Math.abs(p)*2,a=D*.5*n*f*(.35+.65*F)+i*Q*f*Math.sin(F*11+p*5+I*40),k=D*p*(1-n*n*.4*f),O=k*U-a*d,V=k*d+a*U;this.p.push(A.x+B.x*Q*F+P.x*O+c.x*V,M+P.y*O+c.y*V,A.z+B.z*Q*F+P.z*O+c.z*V),this.n.push(E.x,E.y,E.z),this.u.push(p+.5,F),this.x.push(g,e*(s+F),C)}if(r<t)for(let p of[0,1]){let f=h+r*3+p;this.i.push(f,f+1,f+3,f+3,f+1,f+4)}}}geo(){let A=new S.BufferGeometry;A.setAttribute("position",new S.Float32BufferAttribute(this.p,3)),A.setAttribute("normal",new S.Float32BufferAttribute(this.n,3)),A.setAttribute("uv",new S.Float32BufferAttribute(this.u,2)),A.setAttribute("x",new S.Float32BufferAttribute(this.x,3)),A.setIndex(this.i);let B=this.c;for(let P=9;P<B.length;P+=17)if(!(B[P]<5||B[P]==14))return A.userData.k=null,A;return A.userData.k=B.length?Float32Array.from(B):null,A}},oQ=class{constructor(){this.p=[],this.n=[],this.u=[],this.i=[]}add(A,B,P,Q=0,D=0){let g=this.p.length/3,E=A.length,e=0,C=LA(1,0,0),t=Math.max(1,Math.round(B[0]*4));for(let o=0;o<E;o++){let s=A[Math.min(o+1,E-1)].clone().sub(A[Math.max(o-1,0)]).normalize();C.addScaledVector(s,-C.dot(s)).normalize();let n=LA().crossVectors(s,C);o&&(e+=A[o].distanceTo(A[o-1]));for(let i=0;i<=P;i++){let I=i/P*XA,h=Q*Math.exp(-e*1.5),c=B[o]*(1+h*(.6+.9*Math.pow(.5+.5*Math.sin(I*5+D),2))+.1*Math.sin(I*3+e*1.3+D)),r=C.clone().multiplyScalar(Math.cos(I)).addScaledVector(n,Math.sin(I));this.p.push(A[o].x+r.x*c,A[o].y+r.y*c,A[o].z+r.z*c),this.n.push(r.x,r.y,r.z),this.u.push(i/P*t,e*.45)}}for(let o=0;o<E-1;o++)for(let s=0;s<P;s++){let n=g+o*(P+1)+s,i=n+P+1;this.i.push(n,n+1,i,i,n+1,i+1)}}geo(){let A=new S.BufferGeometry;return A.setAttribute("position",new S.Float32BufferAttribute(this.p,3)),A.setAttribute("normal",new S.Float32BufferAttribute(this.n,3)),A.setAttribute("uv",new S.Float32BufferAttribute(this.u,2)),A.setIndex(this.i),A}},hC=w=>{let A=aB(w.seed),B=new oQ,P=new oQ,Q=new sP,D=()=>LA(A()*2-1,A()*2-1,A()*2-1),g=[],E=(i,I,h,c,r)=>{let F=r==0?12:r==1?7:4,M=[i.clone()],j=[c];I=I.clone().normalize();for(let U=1;U<=F;U++)I.addScaledVector(D(),r?.2:w.wig??.13).add(LA(r==0?(w.lean||0)*.12*(1-U/F*.6):0,r?w.lift??.07:.05,0)).normalize(),M.push(M[U-1].clone().addScaledVector(I,h/F)),j.push(c*(1-(r==0?.62:.8)*U/F));if(B.add(M,j,r==0?14:r==1?7:4,r==0?w.flare??1:0,w.seed),r<2&&P.add(M.filter((U,d)=>d%2==0||d==F),j.filter((U,d)=>d%2==0||d==F),r==0?7:3,0,w.seed),r==0){let U=w.limbs;for(let d=0;d<U;d++){let p=dA(w.from,1,(d+.3*A())/U),f=Math.min(F-1,Math.floor(p*F)),a=M[f].clone().lerp(M[f+1],p*F-f),k=d*2.4+A()*.8,O=dA(.25,.95,p);E(a,LA(Math.cos(k)+(w.lean||0)*.5,O,Math.sin(k)),w.reach*(1.15-.55*p)*(.8+.4*A()),j[f]*.5,1)}}else if(r==1){let U=w.twigs;for(let d=0;d<U;d++){let p=.3+.7*(d+A()*.5)/U,f=Math.min(F-1,Math.floor(p*F)),a=M[f].clone().lerp(M[Math.min(F,f+1)],FB(p*F-f));E(a,I.clone().multiplyScalar(.6).add(D().multiplyScalar(.9)).add(LA(0,.15,0)),h*(.55-.25*p)*(.7+.6*A()),Math.max(.012,j[f]*.45),2)}}else for(let U=1;U<=F;U++)g.push([M[U],I.clone()])};E(LA(0,-.4,0),LA(w.lean0||0,1,0),w.H,w.R,0);let e=LA(),C=0,t=99,o=0;for(let i of g)e.add(i[0]);e.multiplyScalar(1/g.length);for(let i of g)C=Math.max(C,i[0].distanceTo(e)),t=Math.min(t,i[0].y),o=Math.max(o,i[0].y);let s=w.cards;for(let i=0;i<s;i++){let I=g[A()*g.length|0],h=I[0].clone().sub(e),c=h.length()/C;h.normalize();let r=h.clone().multiplyScalar(.6).add(I[1].clone().multiplyScalar(.4)).add(D().multiplyScalar(.75)).normalize(),F=LA().crossVectors(r,D()).normalize(),M=h.clone().multiplyScalar(.8).add(LA(0,.45,0)).addScaledVector(D(),.25).normalize(),j=w.size*(.7+.6*A()),U=I[0].clone().addScaledVector(D(),j*.25).addScaledVector(r,-j*.35),d=w.cell[A()*w.cell.length|0];Q.add(U,r,F,j,j,d,M,.8,FB(.28+.75*Math.pow(c,1.2)+.2*(U.y-t)/(o-t),.25,1),w.seg||2,.16)}for(let i=0;i<(w.hang||0);i++){let I=g[A()*g.length|0];if(I[0].y<w.hy)continue;let h=A()*XA,c=Math.min(I[0].y-(w.hmin??1),w.hl*(.6+.6*A())),r=w.hw*(.7+.5*A());for(let F=0;F<2;F++)Q.add(I[0],LA((A()-.5)*.1,-1,(A()-.5)*.1).normalize(),LA(Math.cos(h+F*1.6),0,Math.sin(h+F*1.6)),c,r,w.hc,LA(Math.cos(h)*.6,.5,Math.sin(h)*.6),1.5,.55+.4*A(),4,0,0)}let n=B.p;for(let i=0;i<(w.ivy||0);i++){let I=15*(A()*A()*9|0)+(A()*15|0),h=LA(n[I*3],n[I*3+1],n[I*3+2]),c=LA(B.n[I*3],B.n[I*3+1],B.n[I*3+2]),r=LA().crossVectors(c,LA(0,1,0)).normalize();if(h.y>w.H*.7)continue;let F=.8+A()*.9;Q.add(h.clone().addScaledVector(c,.05).add(LA(0,-.2+A()*.7,0)),LA(c.x*.12+(A()-.5)*.5,1,c.z*.12+(A()-.5)*.5).normalize(),r.addScaledVector(c,(A()-.5)*.7).normalize(),F,F*.8,A()<.75?4:2,c.clone().add(LA(0,.3,0)).normalize(),.12,.75,2)}return{bark:B.geo(),leaf:Q.geo(),pts:Q.k.map(([i,I])=>[0,1,2].map(h=>(Q.p[(i+I*2)*3+h]+Q.p[(i+I*2+1)*3+h])/2)),barkL:P.geo(),leafL:Q.low(4,1.95)}},ni=(w,A,B,P)=>{let Q=aB(w),D=new sP;for(let g=0;g<B;g++){let E=g*2.4+Q(),e=Math.sqrt((g+.5)/B),C=(1-e*e)*P*.75,t=LA(Math.cos(E)*e*1.1,1.05-e*.55,Math.sin(E)*e*1.1).normalize(),o=LA(-Math.sin(E),(Q()-.5)*.8,Math.cos(E)).normalize(),s=.75+Q()*.45,n=LA(Math.cos(E)*e*.45,C*.75-.05,Math.sin(E)*e*.45);D.add(n,t,o,s,s,A[g%A.length],LA(t.x*.8,t.y+.25,t.z*.8).normalize(),.5,FB(.35+e*.35+C*.5,0,1),2,.12)}return{g:D.geo(),l:D.low(2,1.4)}},M4=(w,A,B)=>{let P=new sP;for(let Q=0;Q<w;Q++){let D=Q/w*Math.PI+.3,g=Q%2?1:-1;P.add(LA(-Math.sin(D)*.08*g,-.03,Math.cos(D)*.08*g),LA(-Math.sin(D)*A*g,1,Math.cos(D)*A*g).normalize(),LA(Math.cos(D),0,Math.sin(D)),1,1,0,LA(-Math.sin(D)*.25*g,1,Math.cos(D)*.25*g).normalize(),.45,.95,B,.05,0)}return P.geo()},Mh=w=>{let A=aB(3),B={},P=cC(),Q=F4(),D=Math.random,g=[],E=0,e={arch:[1,2].map(T=>hC({seed:20+T,H:7.6,R:.36,lean:.9,wig:.3,limbs:9,from:.42,reach:3.4,twigs:5,cards:1150,size:1.15,cell:[0,0,14,1],hang:26,hy:3.6,hl:2.2,hw:.8,hc:4,hmin:1.3,ivy:46})),giant:[1,2].map(T=>hC({seed:40+T,H:17,R:.85,lean:.12,wig:.09,limbs:13,from:.34,reach:6.2,twigs:5,cards:1500,size:1.75,cell:[1,1,0],hang:44,hy:6,hl:4.4,hw:1.1,hc:4,hmin:2.5,ivy:230,flare:1.15})),willow:[1,2].map(T=>hC({seed:60+T,H:6.6,R:.42,lean:.35,wig:.2,limbs:10,from:.45,reach:3.3,twigs:4,cards:380,size:1,cell:[3,14],hang:430,hy:2.6,hl:3.6,hw:1.15,hc:3,hmin:.35,ivy:24,lift:.12})),young:[1,2].map(T=>hC({seed:80+T,H:6.4,R:.1,lean:.1,wig:.13,limbs:11,from:.25,reach:2,twigs:4,cards:520,size:.95,cell:[14,14,0],flare:.4})),back:[1,2,3].map(T=>hC({seed:90+T,H:11+T,R:.32,wig:.1,limbs:10,from:.16,reach:4.6,twigs:3,cards:430,size:2.3,cell:T==2?[1,2]:[1,0],flare:.6,seg:1}))};e.pine=[1,2].map(T=>{let N=aB(120+T),G=new oQ,l=new oQ,m=new sP,BA=12,X=[],nA=[];for(let hA=0;hA<=8;hA++)X.push(LA((N()-.5)*.1,-.4+hA/8*(BA+.2),(N()-.5)*.1)),nA.push(.24*(1-hA/8*.93));G.add(X,nA,8,.8,T),l.add([X[0],X[4],X[8]],[nA[0],nA[4],nA[8]],5,0,T);for(let hA=1.1,IA=0;hA<BA-.1;hA+=dA(.52,.3,hA/BA),IA++){let b=(2.75*Math.pow(1-hA/BA,.85)+.16)*(.88+N()*.24),W=Math.max(4,Math.round(4+b*2.2));for(let eA=0;eA<W;eA++){let aA=eA/W*XA+IA*1.7+N()*.5,v=b*(.85+N()*.3),_=dA(-.22,.55,hA/BA);m.add(LA(Math.cos(aA)*.05,hA,Math.sin(aA)*.05),LA(Math.cos(aA),_,Math.sin(aA)).normalize(),LA(-Math.sin(aA),(N()-.5)*.7,Math.cos(aA)).normalize(),v,Math.max(.5,v*.62),3,LA(Math.cos(aA)*.8,.6,Math.sin(aA)*.8).normalize(),.35,.4+.6*N(),2,.2)}}return m.add(LA(0,BA-1,0),LA(0,1,0),LA(1,0,0),1.2,.5,3,LA(0,1,0),.3,1,1),{bark:G.geo(),leaf:m.geo(),pts:[[0,5,0]],barkL:l.geo(),leafL:m.low(2,1.35)}});let C=cC({JUN:1}),t=LA(0,1,0),o=(T,N,G,l,m,BA,X,nA={})=>{for(let hA=0;hA<l;hA++){let IA=hA*2.4+N()*.5,b=hA/l,W=dA(nA.e0??1.1,nA.e1??-.25,b)+N()*.15,eA=LA(Math.cos(IA)*Math.cos(W),Math.sin(W),Math.sin(IA)*Math.cos(W)),aA=(N()-.5)*(nA.tw??.5),v=LA(-Math.sin(IA),aA,Math.cos(IA)).normalize();T[(nA.seg??5)>2?"fold":"add"](G.clone().addScaledVector(eA,nA.r0??.05),eA,v,m*(.8+N()*.35),BA*(.85+N()*.3),X,LA(eA.x*.45,.85,eA.z*.45).normalize(),nA.fl??.7,.5+.5*(1-b),nA.seg??5,(nA.dr??.55)*(.8+N()*.5),.05,nA.V??.34,nA.rip??.006,(N()-.5)*.9)}};e.palm=[1,2].map(T=>{let N=aB(200+T),G=new oQ,l=new oQ,m=new sP,BA=6.4+T*1.5,X=[],nA=[],hA=0;for(let W=0;W<=12;W++){let eA=W/12;hA=1.7*eA*eA,X.push(LA(hA,-.4+eA*BA,Math.sin(eA*3)*.12)),nA.push(dA(.21,.12,eA)*(1+.5*Math.exp(-eA*9)))}G.add(X,nA,10,.3,T),l.add([X[0],X[6],X[12]],[nA[0],nA[6],nA[12]],5,0,T);let IA=X[12];o(m,N,IA,17,3.5,2.5,0,{e0:1.25,e1:-.55,dr:.62});let b=new sP;return o(b,aB(200+T),IA,11,3.5,2.9,0,{e0:1.25,e1:-.55,dr:.62,seg:2}),{bark:G.geo(),leaf:m.geo(),pts:m.k.map(([W,eA])=>[0,1,2].map(aA=>m.p[(W+eA*2)*3+aA])),barkL:l.geo(),leafL:b.geo(),jun:1}}),e.tfern=[1,2].map(T=>{let N=aB(220+T),G=new oQ,l=new oQ,m=new sP,BA=2.1+T*.9,X=[],nA=[];for(let IA=0;IA<=6;IA++){let b=IA/6;X.push(LA(.35*b*b,-.3+b*BA,0)),nA.push(.13*(1-.25*b))}G.add(X,nA,8,.4,T),l.add([X[0],X[6]],[nA[0],nA[6]],4,0,T),o(m,N,X[6],18,2,1.35,0,{e0:1.15,e1:.05,dr:.62});let hA=new sP;return o(hA,aB(220+T),X[6],11,2,1.7,0,{e0:1.15,e1:.05,dr:.62,seg:2}),{bark:G.geo(),leaf:m.geo(),pts:m.k.map(([IA,b])=>[0,1,2].map(W=>m.p[(IA+b*2)*3+W])),barkL:l.geo(),leafL:hA.geo(),jun:1}});let s=[(()=>{let T=new sP,N=new sP;return o(T,aB(240),LA(0,-.05,0),9,2.5,2.1,1,{e0:1.4,e1:.75,dr:.42,tw:.9,seg:8,V:.42,rip:.016}),o(N,aB(240),LA(0,-.05,0),6,2.5,2.4,1,{e0:1.4,e1:.75,dr:.42,tw:.9,seg:2}),{g:T.geo(),l:N.geo()}})(),(()=>{let T=(N,G)=>{let l=aB(250),m=new sP;for(let BA=0;BA<N;BA++){let X=BA*2.4+l(),nA=Math.sqrt((BA+.5)/N)*.55;m.add(LA(Math.cos(X)*nA*.7,-.06,Math.sin(X)*nA*.7),LA(Math.cos(X)*nA*.7,1,Math.sin(X)*nA*.7).normalize(),LA(-Math.sin(X),0,Math.cos(X)),(1.15+l()*.5)*G,(1.15+l()*.5)*G,2,LA(Math.cos(X)*.35,.9,Math.sin(X)*.35).normalize(),.4,.55+nA*.8,2,.12,0)}return m.geo()};return{g:T(11,1),l:T(5,1.35)}})()],n=[ni(1,[2],34,1),ni(2,[14,0],32,1.1),ni(3,[1,2],34,1)],i=(T,N,G,l,m,BA,X,nA,hA,IA,b=0,W=null)=>{let eA=Math.floor((l/WA%1+1)%1*oD)%oD,aA=T+"|"+eA;(B[aA]??={g:N,m:G,gl:W,a:[]}).a.push([l,m,BA,X,nA,hA,IA,b])},I=(T=.12)=>{let N=1+(A()-.5)*2*T,G=(A()-.5)*T*1.2;return[N*(1+G),N,N*(1-G)]},h=(T,N)=>{let G=AB(T);return Math.atan2(-(N<0?-1:1)*G.tx,(N<0?-1:1)*-G.tz)*1},c=(T,N,G,l,m)=>{let BA=e[T],X=A()*BA.length|0,nA=T=="pine"?I(.12).map((b,W)=>b*[.5,.66,.78][W]):I(.14),hA=l*(.9+A()*.25),IA=ZB(N,G)-.1;if(T!="back"){let b=AB(N),W=G<0?-1:1,eA=Math.cos(m),aA=Math.sin(m),v=99;for(let _ of BA[X].pts){if(_[1]*hA+IA>8.6)continue;let iA=(_[0]*eA+_[2]*aA)*l,u=(-_[0]*aA+_[2]*eA)*l;v=Math.min(v,W*(G-b.tz*iA+b.tx*u))}v<2.7&&(G+=W*(2.7-v),IA=ZB(N,G)-.1)}i(T+X+"b",BA[X].bark,Q,N,G,IA,m,l,hA,[1,1,1],0,BA[X].barkL),i(T+X+"l",BA[X].leaf,BA[X].jun?C:P,N,G,IA,m,l,hA,nA,0,BA[X].leafL)},r=(T,N)=>{let G=AB(T),l=N<0?-1:1,m=G.tz*l,BA=-G.tx*l;return Math.atan2(-BA,m)};for(let T of[-1,1]){let N=T<0?0:4;for(;N<WA-3;){let G=nC(N+T*14),l=eB(N,T),m=A();if(VB(N,T)>1||VB(N+6,T)>3||VB(N-6,T)>3){N+=5;continue}if(T<0&&GB(N)>.35){c("pine",N,T*(l+1.8+A()*4),.65+A()*.75,A()*XA),A()<.6&&c("pine",N+A()*2,T*(l+5+A()*6),.9+A()*.7,A()*XA),N+=1.7+A()*2.4;continue}if(VP(N)>.1+.75*JB(N*2.7,7)){m<.36?c("giant",N,T*(l+4.2+A()*2.6),.8+A()*.3,A()*XA):m<.6?c("palm",N,T*(l+1.6+A()*2.4),.8+A()*.4,r(N,T)+(A()-.5)*1.4):m<.86?c("tfern",N,T*(l+1+A()*2),.85+A()*.4,A()*XA):c("arch",N,T*(l+2.9+A()*1.6),.9+A()*.3,r(N,T)+(A()-.5)*.9),N+=2.5+A()*2.1;continue}m<.34-.2*G?c("giant",N,T*(l+4.6+A()*3.5),.85+A()*.35,A()*XA):m<.62?c("arch",N,T*(l+2.9+A()*1.6),.85+A()*.35,r(N,T)+(A()-.5)*.9):m<.8?c("willow",N,T*(l+2.6+A()*1.8),.9+A()*.4,r(N,T)+(A()-.5)):c("young",N,T*(l+2.4+A()*2.5),.8+A()*.5,A()*XA),N+=(4.4+A()*4.2)*(1+G*1.5)}for(let G=0;G<WA;G+=2.5){let l=nC(G+T*14),m=VB(G+1,T);if(m>1){let X=eB(G+1,T)+NP(G+1,m-1,T);A()<.75&&c("back",G+1,T*(X+3+A()*3),.55+A()*.4,A()*XA),A()<.35&&c("young",G+1,T*(X+2.4+A()*2),.6+A()*.4,A()*XA),A()<.4&&c("back",G+1,T*(X+8+A()*9),.8+A()*.4,A()*XA);continue}if(GB(G)>.2){A()<.8&&c("pine",G+A()*2,T*(eB(G,T)+(T<0?10:8)+A()*8),.8+A()*.8,A()*XA),T>0&&(A()<.8&&c("pine",G+A()*2,20+A()*16,.9+A()*.8,A()*XA),A()<.4&&c("back",G,17+A()*18,.8+A()*.5,A()*XA));continue}A()<.9-.55*l&&c("back",G+A()*2,T*(eB(G,T)+11+A()*8),.75+A()*.4,A()*XA),A()<.6&&c("back",G+A()*2,T*(Math.max(24,eB(G,T)+8)+A()*14),.9+A()*.55,A()*XA),A()<.28&&c("young",G,T*(eB(G,T)+5+A()*8),.7+A()*.7,A()*XA)}for(let G=0;G<WA;G+=1.15){let l=eB(G,T);for(let[m,BA,X]of[[.7,2.2,.1],[4.2,8,.62],[8,16,.85]])if(A()<X&&VB(G+1,T)<1){let nA=T*(l+m+A()*(BA-m)),hA=(m<1?.6:1)+A()*1.1;if(VP(G)>.3+A()*.4){let W=A()<.42?0:1;if(nA+=T*(m<1&&W==0?1.3:.2),m<8){i("js"+W,s[W].g,C,G+A(),nA,ZB(G,nA)-.06,A()*XA,.55+hA*.36,.55+hA*.36,I(.14),0,s[W].l);continue}}let IA=JB(G*.13+m,T*4+7)*3|0,b=n[Math.min(2,IA)];i("sh"+IA,b.g,P,G+A(),nA,ZB(G,nA)-.06,A()*XA,hA*1.25,hA,I(.18),0,b.l)}}}for(let T in B)E+=B[T].a.length;let F=M4(3,.28,2),M=cC({COVER:"62."}),j=cC({COVER:"62.",JUN:1}),U=cC({COVER:"90."}),d=(()=>{let T=new sP;return T.add(LA(0,0,-.5),LA(0,0,1),LA(1,0,0),1,1,15,LA(0,1,0),0,1,1),T.geo()})(),p={5:1.35,6:.95,7:1.25,8:1.05,9:1.15,10:1.05,11:1.1,12:1.55,13:1.25};for(let T of[-1,1])for(let N=0;N<WA;N+=.115){let G=eB(N,T),l=A(),m=.12+(l<.62?A()*4.2:l<.9?3.5+A()*5:8+A()*9),BA=T*(G+m),X=VB(N,T),nA=nC(N+T*14),hA=AB(N,BA),IA=JB(hA.x*.16+40,hA.z*.16),b=JB(hA.x*.11,hA.z*.11+70),W=JB(hA.x*.4,hA.z*.4+20),eA=6,aA=A();if(VP(N)>A()*.8+.1){let iA=ZB(N,BA)-.03;if(m<9){if(A()<.42)continue;let u=A();if(u<.075&&m>.4){let J=1+A()*.55;i("jcov",F,j,N,BA,iA,A()*XA,J,J,I(.14),3);continue}eA=u<.62?5:u<.9?13:7;let QA=p[eA]*(.9+A()*.6);i("cov",F,M,N,BA,iA,A()*XA,QA,QA,I(.18),eA)}continue}if(X>1.5&&m>.95)continue;let v=.34+.4*nA+(m<4.6?.16:-.1);if(W>.3&&aA<v){let iA=IA+(A()-.5)*.22;eA=iA<.36?10:iA<.5?8:iA<.62?9:iA<.72?11:b>.5?12:8}else aA<v+.13+(1-nA)*.16?eA=m<1.6&&A()<.5?13:5:aA<v+.32&&(eA=7);let _=p[eA]*(.75+A()*.55);i("cov",F,M,N,BA,ZB(N,BA)-.03,A()*XA,_,_*(eA==6?1.15:1),I(.16),eA)}let f=(()=>{let T=aB(77),N=new sP;for(let G=0;G<11;G++){let l=(T()-.5)*1.3,m=G%3,BA=(T()-.5)*(1.15-m*.32),X=[.62,.55,.5][m]*(.8+T()*.5),nA=.12-m*.36-T()*.12;N.add(LA(BA,nA,.1+T()*.18),LA((T()-.5)*.5,-1,.1+T()*.15).normalize(),LA(Math.cos(l),(T()-.5)*.3,Math.sin(l)).normalize(),X,X*(m==2?.75:.95),[2,1,3,2,0,3,1,2,3,2,1][G],LA(l*.4,.5,.85).normalize(),.6,.75+.25*T(),3,0,0)}return{g:N.geo(),l:N.low(2,1.4)}})();for(let T of[-1,1])for(let N=.145*WA;N<.502*WA;N+=.062){let G=VB(N,T);if(G<3)continue;let l=.5+Math.pow(A(),1.15)*(G-1.2),m=NP(N,l,T),BA=NP(N,l+.55,T),X=BA-m,nA=AB(N),hA=Math.atan2(nA.tz*T,-nA.tx*T),IA=T*(eB(N,T)+m),b=l>12,W=JB(N*.12+T*8,l*.16);if(X>.42){let eA=A();if(eA<.34){let aA=n[A()*3|0];i("ws"+(aA==n[0]?0:aA==n[1]?1:2),aA.g,P,N,IA+T*.15,l-.05,A()*XA,(.6+A()*.8)*(b?1.5:1),(.55+A()*.6)*(b?1.4:1),I(.18),0,aA.l)}else if(!b||A()<.5){let aA=eA<.52?5:W<.38?10:W<.5?9:W<.6?12:eA<.75?13:11,v=p[aA]*(.7+A()*.5)*(b?1.5:1);i("cov",F,U,N,IA+T*.2,l+.05,A()*XA,v,v,I(.16),aA)}}if(X<.2&&W>.4&&A()<.34){let eA=(1.1+A()*1.6)*(b?1.35:1);i("vine",f.g,P,N,IA-T*.12,l,hA,eA*1.1,eA*1.5,I(.16),0,f.l)}else if(X<.35&&A()<.05){let eA=.5+A()*.5;i("ws1",n[1].g,P,N,IA,l,A()*XA,eA,eA,I(.2),0,n[1].l)}}{let T=aB(300),N=new oQ,G=new sP,l=(IA,b,W)=>{let eA=AB(IA,b);return LA(eA.x,W,eA.z)},m=WA/Math.round(WA/14),BA=(IA,b,W)=>{for(let eA=0;eA<b;eA++){let aA=T()*(IA.length-1)|0,v=IA[aA].clone().lerp(IA[aA+1],T()),_=T()*XA;G.add(v,LA(Math.cos(_)*.35,-1,Math.sin(_)*.35).normalize(),LA(-Math.sin(_),0,Math.cos(_)),W*(.6+T()*.8),W*.7,T()<.7?4:2,LA(Math.cos(_)*.5,.7,Math.sin(_)*.5).normalize(),.8,.55+.4*T(),2,0)}};for(let IA=.026*WA;IA<.155*WA;IA+=2.7){if(T()>.15+VP(IA)*1.1)continue;let b=IA+(T()-.5)*7,W=-7.5-T()*2,eA=7.5+T()*2,aA=11+T()*4,v=11+T()*4,_=Math.max(9.3,Math.min(aA,v)-1-T()*2.6),iA=[],u=[],QA=18,J=.025+T()*T()*.075;for(let $=0;$<=QA;$++){let wA=$/QA,rA=4*wA*(1-wA);iA.push(l(dA(IA,b,wA),dA(W,eA,wA),dA(aA,v,wA)*(1-rA)+_*rA+.08*Math.sin(wA*17+IA))),u.push(J)}N.add(iA,u,5,0,IA),BA(iA,10,.8);for(let $=0;$<2;$++){let wA=T()<.5?-1:1,rA=wA*(2.9+T()*3.4),TA=.5+T()*T()*5,R=[],RA=[],zA=.012+T()*.022,x=T()*6;for(let H=0;H<=9;H++){let y=H/9;R.push(l(IA+T()*.06+.22*Math.sin(y*4+x),rA+.18*Math.sin(y*5+x*2)*(1-y*.4),dA(11.5,TA,y))),RA.push(zA)}N.add(R,RA,4,0,IA),T()<.55&&BA(R,5,.55)}}for(let IA of[.086,.127]){let b=(Math.floor(IA*WA/m)+.5)*m,W=[],eA=[];for(let aA=0;aA<=16;aA++){let v=aA/16;W.push(l(b+dA(-2.2,2.2,v),dA(-12,12,v),dA(9.2,12.6,v)+.25*Math.sin(v*6))),eA.push(dA(.85,.5,v))}N.add(W,eA,16,0,IA),BA(W,70,1.05);for(let aA=0;aA<34;aA++){let v=.15+T()*.7,_=W[0].clone().lerp(W[16],v);_.y+=.45+.2*Math.sin(v*6);let iA=T()*XA,u=.7+T()*.5;G.add(_,LA(Math.cos(iA)*.6,.8,Math.sin(iA)*.6).normalize(),LA(-Math.sin(iA),0,Math.cos(iA)),u,u,5,LA(0,1,0),.3,.9,2,.3)}}let X=new S.Mesh(N.geo(),Q);X.name="trunk",w.add(X);let nA=new S.Mesh(G.geo(),P);nA.name="leaf",w.add(nA);let hA=G.c;for(let IA=0;IA<hA.length;IA+=17)hA[IA+9]<5&&g.push({x:hA[IA],y:0,z:hA[IA+2],r:1.5,ry:0,sx:1,sy:1,c:[1,1,1],k:Float32Array.from(hA.slice(IA,IA+17)).map((b,W)=>W==0||W==2?0:b)})}for(let T=0;T<WA;T+=1.3){let N=A()<.5?-1:1;if(JB(T*.05,N*9+3)>.55&&XB(T)<.02){let l=N*(eB(T,N)-.7-A()*1.7);i("pad",d,U,T,l,.014+A()*.012,A()*XA,.9+A()*.8,1,I(.12),15)}}let a=new S.Matrix4,k=new S.Quaternion,O=LA(0,1,0),V=T=>{let N=new S.BufferGeometry;for(let G in T.attributes)N.setAttribute(G,T.attributes[G]);return N.setIndex(T.index),N},Z=[],PA=0;for(let T in B){let{g:N,m:G,a:l,gl:m}=B[T],BA=G===P&&N.userData.k,X=BA?(()=>{let W=0;for(let eA=0;eA<BA.length;eA+=17)W=Math.max(W,Math.hypot(BA[eA],BA[eA+2])+1);return W})():0,nA=V(N),hA=new S.InstancedMesh(nA,G,l.length),IA=new Float32Array(l.length*4);l.forEach((W,eA)=>{let aA=AB(W[0],W[1],W[2]);a.compose(LA(aA.x,W[2],aA.z),k.setFromAxisAngle(O,W[3]),LA(W[4],W[5],W[4])),hA.setMatrixAt(eA,a),IA.set([...W[6],W[7]],eA*4),BA&&!/^back|^pine/.test(T)&&g.push({x:aA.x,y:W[2],z:aA.z,ry:W[3],sx:W[4],sy:W[5],c:W[6],k:BA,r:X*W[4]})}),nA.setAttribute("ic",new S.InstancedBufferAttribute(IA,4)),hA.computeBoundingSphere(),hA.name=/^cov|^pad|^jcov/.test(T)?"cover":/^back/.test(T)?"back":/b\|/.test(T)?"trunk":/^sh|^ws|^vine|^js/.test(T)?"shrub":"leaf",w.add(hA),PA+=l.length*N.index.count/3;let b={o:hA,c:hA.boundingSphere.center,r:hA.boundingSphere.radius,far:hA.name=="cover"?/^pad/.test(T)?95:62:hA.name=="shrub"?130:1e9};if(m){let W=V(m),eA=new S.InstancedMesh(W,G,l.length);eA.instanceMatrix=hA.instanceMatrix,W.setAttribute("ic",nA.attributes.ic),eA.boundingSphere=hA.boundingSphere,eA.name=hA.name,eA.userData.low=1,w.add(eA),b.q=eA}Z.push(b)}return{tris:PA,cards:E,lods:Z,near:g}};var a4=S.Vector3,lB=(w,A,B)=>new a4(w,A,B),ii=(w,A,B)=>{let P=FB(.5+.5*(A-w)/B);return dA(A,w,P)-B*P*(1-P)},ci=(w,A,B)=>{let P=(w.x-A[0])/B[0],Q=(w.y-A[1])/B[1],D=(w.z-A[2])/B[2];return(Math.sqrt(P*P+Q*Q+D*D)-1)*Math.min(...B)},ah=w=>{let A=ci(w,[0,-.02,-.02],[.3,.285,.36]);A=ii(A,ci(w,[0,.155,.25],[.215,.205,.215]),.12),A=ii(A,ci(w,[0,-0,-.34],[.13,.1,.17]),.14);let B=Math.abs(w.x);return A=ii(A,Math.hypot(B-.13,w.y-.1,w.z-.36)-.085,.06),A},No=w=>{let A=1.2,B=lB();for(let P=0;P<60;P++)B.copy(w).multiplyScalar(A),A-=ah(B)*.7;return B.copy(w).multiplyScalar(A)},hi=w=>{let B=(P,Q,D)=>ah(lB(w.x+P,w.y+Q,w.z+D));return lB(B(.004,0,0)-B(-.004,0,0),B(0,.004,0)-B(0,-.004,0),B(0,0,.004)-B(0,0,-.004)).normalize()},fh=()=>{
  let w=new S.Group;
  w.name="bird";
  w.userData.blow=new S.Vector3(0,0,-1);w.userData.down={visible:!0};
  let pivot=new S.Group;
  pivot.rotation.y=Math.PI;
  pivot.scale.setScalar(0.82);

  let mkMat=(r,g,b,rough=0.62,rim=0.22,grain=0.14)=>fB({fm:`
    #ifndef DEPTH
    float sh=sunSh(P,gl_FragCoord.xy),sv=skyVis(P+vec3(0.,.2,0.));
    // Subtle procedural feather barb micro-shading + warm underside occlusion
    float barb=sin(P.x*26.+P.y*19.+sin(P.z*31.)*1.4)*0.5+sin(P.y*34.-P.x*17.)*0.5;
    float fluff=1.+barb*${grain.toFixed(3)};
    float hemi=0.72+0.28*clamp(n.y*0.5+0.5,0.,1.);
    vec3 base=vec3(${r.toFixed(3)},${g.toFixed(3)},${b.toFixed(3)})*fluff*hemi;
    float ndl=max(dot(n,sunD),0.);
    float wrap=max((dot(n,sunD)+0.35)/1.35,0.);
    float fr=pow(1.-max(dot(n,V),0.),2.8);
    vec3 sss=vec3(0.95,0.48,0.04)*wrap*(0.16+0.22*sh);
    col=base*(skyC*sv*.48+gndC*.16+sunC*(.18+1.15*ndl*sh))+sss+vec3(1.,.78,.28)*fr*${rim.toFixed(3)}*(0.4+0.6*sv)+sunC*sh*ggx(n,V,${rough.toFixed(2)})*.16;
    #endif`});

  // True Linear-HDR colors (pow(sRGB, 2.2)) for rich, realistic golden-amber plumage
  let yellowMat=mkMat(0.68,0.35,0.009,0.58,0.20,0.035);
  let featherMat=mkMat(0.78,0.42,0.014,0.52,0.24,0.045);
  let bellyMat=mkMat(0.82,0.56,0.10,0.68,0.12,0.025);
  let beakMat=mkMat(0.78,0.16,0.008,0.24,0.10,0.0);
  let eyeMat=mkMat(0.008,0.010,0.016,0.06,0.14,0.0);
  let sparkleMat=fB({fm:`#ifndef DEPTH\ncol=vec3(1.8,1.8,1.8);\n#endif`});
  let blushMat=mkMat(0.68,0.15,0.11,0.74,0.06,0.05);

  // Dummy first child so engine's U=I.root.children[0].geometry; U.instanceCount=... works cleanly
  let bodyGeo=new S.IcosahedronGeometry(0.53,4);
  let bodyMesh=new S.Mesh(bodyGeo,yellowMat);
  bodyMesh.scale.set(0.98,0.94,1.12);
  bodyMesh.position.set(0,-0.04,0.08);
  pivot.add(bodyMesh);
  w.add(bodyMesh);
  // Keep bodyMesh inside pivot while exposing dummy mesh as w.children[0]
  let dummyGeo=new S.BufferGeometry();
  dummyGeo.setAttribute("position",new S.BufferAttribute(new Float32Array(0),3));
  let dummyMesh=new S.Mesh(dummyGeo,yellowMat);
  dummyMesh.visible=!1;
  w.remove(bodyMesh);
  w.add(dummyMesh);
  w.add(pivot);
  pivot.add(bodyMesh);

  let headGeo=new S.IcosahedronGeometry(0.36,4);
  let headMesh=new S.Mesh(headGeo,yellowMat);
  headMesh.position.set(0,0.34,-0.26);
  headMesh.scale.set(0.98,0.95,1.0);
  pivot.add(headMesh);

  let bellyGeo=new S.IcosahedronGeometry(0.41,3);
  let bellyMesh=new S.Mesh(bellyGeo,bellyMat);
  bellyMesh.position.set(0,-0.18,-0.06);
  bellyMesh.scale.set(0.92,0.8,0.96);
  pivot.add(bellyMesh);

  let tuftGeo=new S.ConeGeometry(0.1,0.22,6);
  [[0,0.68,-0.26,-0.15,0,0,0.9],[-0.1,0.65,-0.18,0.1,0,0.35,0.75],[0.1,0.65,-0.18,0.1,0,-0.35,0.75],[-0.36,0.08,0.12,0.3,0,0.95,0.72],[0.36,0.08,0.12,0.3,0,-0.95,0.72]].forEach(([x,y,z,rx,ry,rz,sc])=>{
    let t=new S.Mesh(tuftGeo,yellowMat);
    t.position.set(x,y,z);t.rotation.set(rx,ry,rz);t.scale.setScalar(sc);
    pivot.add(t);
  });

  let eyeGeo=new S.SphereGeometry(0.105,10,10),sparkleGeo=new S.SphereGeometry(0.035,6,6),blushGeo=new S.SphereGeometry(0.075,8,6);
  [-1,1].forEach(side=>{
    let eg=new S.Group;eg.position.set(side*0.18,0.36,-0.56);
    eg.add(new S.Mesh(eyeGeo,eyeMat));
    let sp=new S.Mesh(sparkleGeo,sparkleMat);sp.position.set(side*0.025,0.035,-0.085);eg.add(sp);
    pivot.add(eg);
    let bl=new S.Mesh(blushGeo,blushMat);bl.position.set(side*0.28,0.24,-0.49);bl.scale.set(1.0,0.6,0.45);
    pivot.add(bl);
  });

  let upperBeak=new S.Mesh(new S.ConeGeometry(0.11,0.26,6),beakMat);
  upperBeak.position.set(0,0.29,-0.7);upperBeak.rotation.x=-Math.PI*0.48;pivot.add(upperBeak);
  let lowerBeak=new S.Mesh(new S.ConeGeometry(0.08,0.18,6),beakMat);
  lowerBeak.position.set(0,0.22,-0.66);lowerBeak.rotation.x=-Math.PI*0.58;pivot.add(lowerBeak);

  let wingArmGeo=new S.SphereGeometry(0.26,8,8);
  let bladeGeo=new S.BoxGeometry(0.54,0.035,0.18);
  let buildWing=side=>{
    let wg=new S.Group;wg.position.set(side*0.42,0.06,0.04);
    let sh=new S.Mesh(wingArmGeo,yellowMat);sh.position.set(side*0.22,0,0);sh.scale.set(1.1,0.42,0.88);wg.add(sh);
    for(let i=0;i<8;i++){
      let t=i/7,bl=new S.Mesh(bladeGeo,featherMat);
      let span=0.46+(1-Math.abs(t-0.35))*0.28;
      bl.scale.set(span/0.54,1,0.95+(1-t)*0.22);
      bl.position.set(side*(0.36+(1-t)*0.22),0.01-t*0.02,-0.16+t*0.38);
      bl.rotation.y=side*(0.32-t*0.72);
      bl.rotation.z=side*(0.06-t*0.08);
      wg.add(bl);
    }
    return wg;
  };
  let leftWing=buildWing(-1),rightWing=buildWing(1);
  pivot.add(leftWing,rightWing);

  let tailGroup=new S.Group;tailGroup.position.set(0,-0.02,0.54);
  let tailBladeGeo=new S.BoxGeometry(0.15,0.03,0.46);
  for(let i=0;i<9;i++){
    let t=(i/8)*2-1,ang=t*0.68,f=new S.Mesh(tailBladeGeo,featherMat);
    f.position.set(Math.sin(ang)*0.22,0.02,Math.cos(ang)*0.16);
    f.rotation.y=-ang;f.rotation.x=-0.18;tailGroup.add(f);
  }
  pivot.add(tailGroup);

  let footGeo=new S.SphereGeometry(0.085,6,6);
  [-1,1].forEach(side=>{
    let ft=new S.Mesh(footGeo,beakMat);ft.position.set(side*0.16,-0.48,0.12);ft.scale.set(0.9,0.55,1.3);pivot.add(ft);
  });

  let tips=[new S.Vector3(-0.9,0,0),new S.Vector3(0.9,0,0)];
  let p=(t,opts={})=>{
    let a=opts.a??0.3,lag=opts.lag??0,fold=opts.fold??0,tp=opts.tp??0;
    leftWing.rotation.z=-a+0.12;
    rightWing.rotation.z=a-0.12;
    leftWing.rotation.x=lag*0.45;
    rightWing.rotation.x=lag*0.45;
    leftWing.rotation.y=fold*0.35;
    rightWing.rotation.y=-fold*0.35;
    tailGroup.rotation.x=tp*1.2+Math.sin(t*6)*0.05;
    tips[0].set(-0.95*Math.cos(a),0.95*Math.sin(a),0);
    tips[1].set(0.95*Math.cos(a),0.95*Math.sin(a),0);
  };
  p(0,{a:0.3});
  return {root:w,pose:p,tipW:tips};
};var Ii={"0":{n:99,p:window.__GAME_BINS["buf_000.bin"],c:"UIUoUowsT4MoR3UjUIInToUpYoYobaE1ZpcxV4soTYEnToQpU4EkR3glTX4lZpQvgKgwZ582P28kUIssSXolTnwkRnIiS30mYYssbZIrZZAtP2wiRnMiS38nQ3QlS3okVoUlc54wdKg2b6U2RHMjOmUgR3gkSnMhWJItUYssdrQ8bJcvYZc0TYMpU4kpQ3AiTXskVZAsSX0nc6Mza5ArbJcvToUqSn8oUIwsR3wnRXclTYYqdas3aJ82cLE9QnQlUIAlTHslRXclUYImQWsge683YZQxb5wwUYwsRnUkQWgeR34pVIgoQHIldqMyX48vbak5QXcnRXAhYJYqUogpRnonTXojcZovc50wcac2OWYhSncjPGcgSnUiQXEkRXQjYpEvhrw7eK03",s:[[[.5189,.0177,-.0048,.00755],[.5223,.1647,-.0075,.00652],[.5267,.3115,-.0091,.00549],[.5038,.4567,-.0143,.00446],[.4735,.5999,-.0279,.00343],[.4591,.6963,-.0389,.00275]],[[.5197,.0667,-.0058,.00343],[.6235,.1091,.0156,.00292],[.7295,.1499,.0278,.0024],[.8363,.1893,.0367,.00189],[.9373,.2416,.0466,.00137]],[[.5193,.1157,-.0063,.00343],[.426,.158,.0094,.00292],[.3367,.2076,.0269,.0024],[.2423,.2448,.0467,.00189],[.1483,.284,.0656,.00137]],[[.5264,.2135,-.0081,.00343],[.6017,.2489,.0553,.00292],[.6701,.2917,.1221,.0024],[.736,.3345,.1912,.00189],[.7923,.38,.2666,.00137]],[[.5282,.2625,-.0074,.00343],[.4178,.3233,-.0217,.00292],[.3099,.3856,-.0445,.0024],[.2046,.4485,-.0764,.00189],[.105,.5115,-.1232,.00137]],[[.5267,.3115,-.0091,.00343],[.5936,.3589,.0043,.00292],[.6528,.4142,.0229,.0024],[.7099,.4696,.0467,.00189],[.7652,.5252,.0742,.00137]],[[.5215,.3603,-.011,.00343],[.4555,.4192,-.005,.00292],[.3931,.4816,.0044,.0024],[.3274,.5397,.0179,.00189],[.2658,.6006,.0367,.00137]],[[.5135,.4086,-.0123,.00343],[.5763,.4661,-.006,.00292],[.6331,.5293,.0012,.0024],[.6957,.5869,.0088,.00189],[.7527,.6499,.0156,.00137]],[[.4941,.5046,-.0181,.00343],[.4493,.5519,-.0152,.00292],[.4069,.6011,-.012,.0024],[.3668,.6523,-.0163,.00189],[.328,.7036,-.0272,.00137]],[[.4827,.552,-.023,.00343],[.5318,.5985,.0118,.00292],[.5756,.6413,.0568,.0024],[.6184,.6856,.1013,.00189],[.6531,.7357,.1466,.00137]],[[.4735,.5999,-.0279,.00343],[.4454,.6502,-.0732,.00292],[.4256,.7053,-.1174,.0024],[.4027,.7646,-.1539,.00189],[.388,.8268,-.1898,.00137]],[[.4661,.6482,-.0327,.00343],[.4919,.6942,-.0269,.00292],[.5168,.7407,-.0236,.0024],[.5431,.7865,-.0199,.00189],[.5729,.8298,-.0134,.00137]]]},"1":{n:143,p:window.__GAME_BINS["buf_001.bin"],c:window.__GAME_BINS["buf_002.bin"],s:[[[.5195,.0177,-.0127,.00827],[.5214,.1787,-.0164,.00714],[.5292,.3394,-.0092,.00601],[.5224,.5,-.0018,.00489],[.4919,.658,.0047,.00376],[.4646,.7613,.0152,.00301]],[[.5204,.0714,-.0139,.00376],[.6289,.1241,-.035,.0032],[.7282,.1889,-.0654,.00263],[.8214,.2562,-.1073,.00207],[.9051,.3259,-.1633,.0015]],[[.5218,.1251,-.0153,.00376],[.4229,.1812,-.0143,.0032],[.3325,.2498,-.0082,.00263],[.2439,.3209,-.0024,.00207],[.1595,.3969,1e-4,.0015]],[[.5214,.1787,-.0164,.00376],[.6298,.2428,.0432,.0032],[.7273,.2994,.1251,.00263],[.8084,.364,.2183,.00207],[.8732,.4341,.32,.0015]],[[.524,.2323,-.0147,.00376],[.4377,.2814,.0526,.0032],[.3618,.3394,.1249,.00263],[.2877,.3955,.2006,.00207],[.219,.4613,.2735,.0015]],[[.5287,.2857,-.0112,.00376],[.6296,.3521,-.0248,.0032],[.725,.4267,-.0326,.00263],[.8082,.515,-.032,.00207],[.8873,.6073,-.0328,.0015]],[[.5292,.3394,-.0092,.00376],[.4288,.4172,.0026,.0032],[.3433,.5079,.0306,.00263],[.2596,.59,.0809,.00207],[.1941,.6741,.1513,.0015]],[[.5284,.3931,-.0077,.00376],[.6066,.4696,.0099,.0032],[.674,.5543,.0331,.00263],[.7356,.6397,.0676,.00207],[.7893,.7282,.1071,.0015]],[[.5275,.4467,-.0047,.00376],[.4779,.4826,-.0485,.0032],[.4266,.5223,-.0868,.00263],[.3802,.5658,-.1272,.00207],[.3403,.6114,-.1718,.0015]],[[.5224,.5,-.0018,.00376],[.5858,.5427,-.0171,.0032],[.6517,.5832,-.027,.00263],[.7142,.6295,-.0326,.00207],[.7777,.6745,-.038,.0015]],[[.5133,.5529,-1e-4,.00376],[.4638,.6128,.0124,.0032],[.4168,.6754,.0209,.00263],[.3704,.7384,.0293,.00207],[.3268,.8031,.0389,.0015]],[[.5043,.6058,.0028,.00376],[.5476,.6555,.0049,.0032],[.5881,.7076,.0072,.00263],[.6226,.7637,.008,.00207],[.6549,.8209,.0028,.0015]],[[.4919,.658,.0047,.00376],[.4524,.7071,.0029,.0032],[.4126,.7555,-.0048,.00263],[.374,.803,-.02,.00207],[.3404,.8525,-.04,.0015]],[[.4793,.71,.0094,.00376],[.5083,.7537,6e-4,.0032],[.5341,.8002,-2e-4,.00263],[.5582,.8473,.0055,.00207],[.5798,.8947,.0156,.0015]]]},"2":{n:180,p:window.__GAME_BINS["buf_003.bin"],c:window.__GAME_BINS["buf_004.bin"],s:[[[.4555,.0177,-.017,.00842],[.4682,.181,-.0135,.00727],[.5011,.3415,-.0118,.00612],[.541,.5002,-.0061,.00497],[.5669,.6615,.0063,.00383],[.578,.7699,.0144,.00306]],[[.4571,.0724,-.0168,.00383],[.5699,.1222,-.0505,.00325],[.6707,.1734,-.1103,.00268],[.7558,.2303,-.1867,.0021],[.8322,.2802,-.2764,.00153]],[[.4609,.1269,-.0151,.00383],[.3764,.1743,.013,.00325],[.3,.2237,.0572,.00268],[.2335,.2735,.1145,.0021],[.1745,.3267,.1768,.00153]],[[.4682,.181,-.0135,.00383],[.5514,.2276,.0058,.00325],[.6317,.2792,.0239,.00268],[.7036,.3428,.0396,.0021],[.7715,.4114,.0521,.00153]],[[.4763,.235,-.0123,.00383],[.366,.2936,-.0089,.00325],[.2606,.3596,-.0209,.00268],[.1612,.427,-.0543,.0021],[.0799,.5077,-.1036,.00153]],[[.4887,.2883,-.0123,.00383],[.591,.3567,.0231,.00325],[.691,.426,.0639,.00268],[.7936,.486,.1124,.0021],[.8926,.545,.1692,.00153]],[[.4887,.2883,-.0123,.00383],[.3934,.3401,-.0375,.00325],[.3031,.4047,-.048,.00268],[.2176,.4762,-.0474,.0021],[.1341,.5496,-.0387,.00153]],[[.5011,.3415,-.0118,.00383],[.5566,.39,.0308,.00325],[.6087,.4424,.0734,.00268],[.6606,.4941,.117,.0021],[.7097,.5464,.1631,.00153]],[[.5169,.3938,-.0117,.00383],[.4658,.4488,-.0316,.00325],[.4259,.5065,-.0649,.00268],[.3877,.5624,-.103,.0021],[.3538,.6152,-.1487,.00153]],[[.5309,.4465,-.0082,.00383],[.6071,.5147,-.0182,.00325],[.6756,.5902,-.0317,.00268],[.7451,.6642,-.0473,.0021],[.81,.7409,-.0685,.00153]],[[.541,.5002,-.0061,.00383],[.4892,.5457,-9e-4,.00325],[.4389,.5927,.005,.00268],[.3977,.6481,.0074,.0021],[.3612,.7068,.0067,.00153]],[[.5499,.554,-.0027,.00383],[.592,.6042,-.0475,.00325],[.6332,.6546,-.093,.00268],[.6803,.7053,-.1319,.0021],[.7305,.7556,-.1672,.00153]],[[.5602,.6074,.002,.00383],[.5119,.6705,8e-4,.00325],[.4621,.7322,.0022,.00268],[.4155,.7965,.0042,.0021],[.3747,.8646,.0053,.00153]],[[.5669,.6615,.0063,.00383],[.6055,.71,.0045,.00325],[.6431,.7593,.0071,.00268],[.6825,.8066,.0145,.0021],[.7232,.8526,.0231,.00153]],[[.5669,.6615,.0063,.00383],[.5329,.7028,.0129,.00325],[.4981,.7431,.0218,.00268],[.4644,.7841,.0318,.0021],[.4324,.826,.0429,.00153]],[[.5744,.7155,.0105,.00383],[.6137,.7694,.0104,.00325],[.6462,.8276,.0087,.00268],[.6758,.8871,.0025,.0021],[.7054,.946,-.0077,.00153]]]},"3":{n:294,p:window.__GAME_BINS["buf_005.bin"],c:window.__GAME_BINS["buf_006.bin"],s:[[[.3284,.0182,.0234,.0038],[.2855,.2046,.0252,.00327],[.245,.3916,.0219,.00275],[.2093,.5795,.0186,.00222],[.1926,.7698,.011,.00169],[.188,.8654,.0084,.00143]],[[.3664,.0182,.0121,.0038],[.3477,.1899,.0078,.00327],[.3322,.3619,.0042,.00275],[.3279,.5343,-.005,.00222],[.3294,.7067,-.0154,.00169],[.3301,.7928,-.0226,.00143]],[[.4044,.0182,-.0056,.0038],[.4013,.171,-.0126,.00327],[.3958,.324,-.0119,.00275],[.3829,.4764,-.0069,.00222],[.3664,.6285,-.0034,.00169],[.3629,.7049,-.0055,.00143]],[[.4425,.0182,.0041,.0038],[.4428,.2246,.0019,.00327],[.463,.43,-.0084,.00275],[.4722,.6362,-.0201,.00222],[.4927,.8417,-.0289,.00169],[.5057,.9442,-.0343,.00143]],[[.4805,.0182,.0676,.0038],[.5021,.224,.0643,.00327],[.5063,.4309,.057,.00275],[.5148,.6351,.024,.00222],[.5159,.8372,-.0205,.00169],[.5131,.9383,-.0424,.00143]],[[.5185,.0182,.0188,.0038],[.544,.2039,.0272,.00327],[.5928,.3846,.0401,.00275],[.6444,.5639,.0592,.00222],[.6761,.7472,.0834,.00169],[.6848,.8403,.091,.00143]],[[.5565,.0182,-.0155,.0038],[.5999,.2208,-.0235,.00327],[.6659,.4168,-.0392,.00275],[.7291,.6138,-.053,.00222],[.8062,.8059,-.0668,.00169],[.8487,.9004,-.0715,.00143]]]},"4":{n:150,p:window.__GAME_BINS["buf_007.bin"],c:window.__GAME_BINS["buf_008.bin"],s:[[[.4473,.0501,-.0419,.0038],[.4371,.229,-.0337,.00327],[.4264,.4076,-.0189,.00274],[.4121,.5851,.0032,.00221],[.4046,.7638,.018,.00169],[.4023,.8535,.0223,.00142]],[[.4967,.0501,.0246,.0038],[.4715,.2478,.0236,.00327],[.4243,.4409,.0396,.00274],[.357,.6273,.0621,.00221],[.2878,.8123,.0907,.00169],[.2579,.9065,.1043,.00142]],[[.5461,.0501,.0332,.0038],[.5546,.2529,.0375,.00327],[.5476,.4559,.0362,.00274],[.547,.659,.0311,.00221],[.5271,.8606,.0216,.00169],[.5128,.9605,.0099,.00142]],[[.5954,.0501,-.0795,.0038],[.6115,.2516,-.0842,.00327],[.6241,.4532,-.092,.00274],[.6395,.6548,-.0916,.00221],[.6452,.8568,-.0933,.00169],[.6481,.9579,-.0935,.00142]],[[.6448,.0501,-.0035,.0038],[.677,.253,-.0065,.00327],[.7033,.4567,-.0123,.00274],[.7084,.6621,-.014,.00221],[.6936,.8669,-.0173,.00169],[.6823,.969,-.0157,.00142]]]},"14":{n:154,p:window.__GAME_BINS["buf_009.bin"],c:window.__GAME_BINS["buf_010.bin"],s:[[[.5474,.018,-.0255,.00854],[.5406,.1838,-.0159,.00738],[.5563,.3475,.0083,.00621],[.5763,.5109,.032,.00505],[.6016,.6728,.0603,.00388],[.6165,.7811,.0786,.00311]],[[.5437,.0733,-.0249,.00388],[.6486,.126,-.0753,.0033],[.7478,.1707,-.1424,.00272],[.8399,.2109,-.2209,.00213],[.9196,.2559,-.31,.00155]],[[.5417,.1286,-.0211,.00388],[.4216,.1796,-.0084,.0033],[.3032,.2352,-.0019,.00272],[.1921,.3045,.0041,.00213],[.0881,.3844,.0024,.00155]],[[.5406,.1838,-.0159,.00388],[.6626,.2608,-.0134,.0033],[.7658,.3586,-.0349,.00272],[.8518,.4721,-.058,.00213],[.9267,.5917,-.0871,.00155]],[[.5428,.2388,-.009,.00388],[.4525,.2812,.02,.0033],[.3695,.3299,.0594,.00272],[.2932,.38,.1092,.00213],[.2186,.4263,.1649,.00155]],[[.5501,.2929,5e-4,.00388],[.6484,.358,-.0037,.0033],[.7444,.4258,-.0137,.00272],[.8382,.4961,-.0271,.00213],[.9276,.572,-.0391,.00155]],[[.5563,.3475,.0083,.00388],[.4872,.4067,-.0441,.0033],[.4328,.4657,-.1121,.00272],[.3823,.524,-.1835,.00213],[.3344,.5743,-.2623,.00155]],[[.5619,.402,.0164,.00388],[.6398,.4657,-.015,.0033],[.7142,.5348,-.0433,.00272],[.7788,.6154,-.0635,.00213],[.829,.7059,-.0826,.00155]],[[.5687,.4565,.0243,.00388],[.4997,.5083,.0198,.0033],[.4314,.5598,.0075,.00272],[.3694,.6182,-.0066,.00213],[.3068,.6728,-.0303,.00155]],[[.5763,.5109,.032,.00388],[.6532,.5778,.0282,.0033],[.7309,.6437,.0311,.00272],[.8068,.7117,.0322,.00213],[.873,.7892,.0289,.00155]],[[.5858,.5649,.0405,.00388],[.5325,.6246,.0042,.0033],[.4834,.6929,-.0221,.00272],[.4371,.7648,-.0435,.00213],[.3917,.8384,-.06,.00155]],[[.5858,.5649,.0405,.00388],[.632,.6138,.0305,.0033],[.678,.6626,.019,.00272],[.7181,.7147,.0018,.00213],[.7584,.767,-.0147,.00155]],[[.5942,.6187,.0511,.00388],[.5402,.6807,.0505,.0033],[.4859,.7423,.0459,.00272],[.4268,.799,.0393,.00213],[.3664,.8544,.0319,.00155]],[[.6016,.6728,.0603,.00388],[.6305,.7103,.0763,.0033],[.6582,.7481,.0939,.00272],[.68,.7879,.1149,.00213],[.698,.8287,.1376,.00155]],[[.6066,.7274,.069,.00388],[.5807,.7659,.08,.0033],[.5614,.8078,.092,.00272],[.5432,.8498,.1055,.00213],[.5257,.8914,.121,.00155]]]}};var Hh=(w,A)=>{let B=atob(w),P=new Uint8Array(B.length);for(let Q=0;Q<B.length;Q++)P[Q]=B.charCodeAt(Q);return new A(P.buffer)},Th=4.2,Uh=[620,1500],So=8.2,H4=(w,A)=>{let B=Ii[w],P=Hh(B.p,Int16Array),Q=Hh(B.c,Uint8Array),D=[],g=[],E=[],e=[],C=(t,o,s,n,i,I,h,c,r,F)=>(D.push(t,o,s),g.push(n,i,I,h),E.push(c,r,F),D.length/3-1);for(let t=0;t<B.n;t++){let o=t*.61803%1,s=I=>[P[(t*8+I)*3]/16e3,P[(t*8+I)*3+1]/16e3,P[(t*8+I)*3+2]/16e3],n=[0,1,2].map(I=>(Q[t*3+I]/255)**2),i=(I,h,c)=>C(...I,h,c,o,0,...n);if(A){let I=i(s(0),0,0),h=[1,2,3,4,5,6].map(r=>i(s(r),(r-1)%3-1,r<4?.3:.66)),c=i(s(7),0,1);e.push(I,h[0],h[1],I,h[1],h[2],h[0],h[3],h[1],h[1],h[3],h[4],h[1],h[4],h[2],h[2],h[4],h[5],h[3],c,h[4],h[4],c,h[5])}else{let I=(M,j)=>M.map((U,d)=>U+(j[d]-U)*.4),h=i(s(0),0,0),c=i(I(s(1),s(4)),-1,.45),r=i(I(s(3),s(6)),1,.45),F=i(s(7),0,1);e.push(h,c,F,h,F,r)}}for(let t of B.s){let o=-1;t.forEach(([s,n,i,I],h)=>{if(!A&&h&&h<t.length-1)return;let c=D.length/3;I=Math.max(I,.0022);for(let r=0;r<3;r++){let F=r*2.094;C(s+Math.cos(F)*I,n,i+Math.sin(F)*I,Math.cos(F),n,.5,1,.1,.065,.035)}if(o>=0)for(let r=0;r<3;r++){let F=(r+1)%3;e.push(o+r,o+F,c+r,c+r,o+F,c+F)}o=c})}return{p:D,l:g,k:E,ix:e}},lh=(w,A)=>{let B=fB({vs:"attribute vec4 lf;attribute vec3 kc;attribute vec4 i0,i1,i2,i3,i4;varying vec4 vL;varying vec4 vK;varying float vH;uniform vec2 band;",u:{band:{value:new S.Vector2(0,Th)}},vm:`vL=lf;vec3 dv=i1.xyz,rv=i2.xyz,zv=normalize(cross(rv,dv))*length(rv);float f=p.y;vK=vec4(kc*i3.rgb,i3.w);n=i4.xyz;
  W=vec4(i0.xyz+dv*f+rv*(p.x-.5)+zv*p.z,1.);W.y-=i0.w*f*f;float q=dot(W.xz,vec2(.31,.23)),sw=i1.w*(.15+f);
  W.xyz+=vec3(sin(t*1.25+q)+.45*sin(t*3.7+q*3.1+i2.w+W.y*2.),.25*sin(t*2.9+q*2.),cos(t*1.05+q*1.3)*.7+.3*sin(t*4.3+q*4.))*sw*.075;
  /* each leaf also trembles on its own stalk */
  if(lf.w<.5)W.xyz+=zv*(sin(t*(3.+lf.z*4.)+lf.z*60.)*.006*lf.y);`,fs:"varying vec4 vL;varying vec4 vK;",fm:`
  #ifndef DEPTH
  float near=distance(cam,P);if(near<.8||smoothstep(lfR-1.7,lfR-.1,near)>hash(gl_FragCoord.xy+.5))discard;
  vec3 X=dFdx(P),Y=dFdy(P),fn=normalize(cross(X,Y));if(dot(fn,V)<0.)fn=-fn;vec3 al=vK.rgb;float s=sunSh(P+n*.05,gl_FragCoord.xy),gl=1.;vec3 nf;
  if(vL.w>.5){nf=normalize(fn+n*.3);al*=.7+.6*vn(vec2(vL.y*160.,vL.x*3.));col=al*(amb(nf,P,vK.w)+sunC*s*max(dot(nf,sunD),0.));}
  else{float ax=abs(vL.x),y=vL.y,cl=smoothstep(6.,1.2,near);
   /* midrib, side veins running to the edge, cells between them */
   float rib=smoothstep(.10,.02,ax),vp=(y-ax*.30)*9.+vL.z*3.,vv=abs(fract(vp)-.5),side=smoothstep(.10,.02,vv)*smoothstep(1.,.5,ax);
   al*=.80+.40*vL.z;al*=mix(.86,1.12,smoothstep(0.,.8,ax));al=mix(al,al*1.45+vec3(.03,.045,.0),cl*max(rib,side*.45)*.7);al*=1.+cl*(vn(vec2(vL.x*22.+vL.z*50.,y*60.))-.5)*.35;
   al=mix(al,vec3(.42,.30,.05),smoothstep(.93,1.,vL.z)*.5*smoothstep(.2,1.,y));
   nf=normalize(fn*.80+n*.55);vec3 tg=normalize(X+Y);nf=normalize(nf+tg*cl*(vv-.25)*.35);
   float ndl=dot(nf,sunD),d=max(ndl,0.)*.85+.08,bk=max(-dot(fn,sunD)*sign(dot(fn,V)),0.),tr=max(-ndl*.5+.35,0.)*.55+bk*.30+pow(max(dot(-V,sunD),0.),4.)*.8;
   vec3 tc=al*vec3(1.35,1.45,.42)+al*al*vec3(.6,.9,0.);tc*=1.-cl*max(rib,side*.5)*.45;
   col=al*amb(nf,P,vK.w)+sunC*s*(al*d+tc*tr)*mix(.45,1.,vK.w)+al*vec3(.35,.5,.12)*vK.w*skyVis(P)*.35;
   vec3 h=normalize(fn+n*.2);col+=(sunC*s*ggx(h,V,.34)*.030+skyC*skyVis(P)*max(h.y*.5+.5,0.)*(.012+.10*pow(1.-max(dot(h,V),0.),4.)))*vK.w;}
  #endif`}),P=Object.keys(Ii),Q=[];for(let n of P)for(let i of[0,1]){let I=H4(n,!i),h=new S.InstancedBufferGeometry;h.setAttribute("position",new S.Float32BufferAttribute(I.p,3)),h.setAttribute("normal",new S.Float32BufferAttribute(new Float32Array(I.p.length),3)),h.setAttribute("uv",new S.Float32BufferAttribute(new Float32Array(I.p.length/3*2),2)),h.setAttribute("lf",new S.Float32BufferAttribute(I.l,4)),h.setAttribute("kc",new S.Float32BufferAttribute(I.k,3)),h.setIndex(I.ix);let c=[0,1,2,3,4].map(F=>{let M=new S.InstancedBufferAttribute(new Float32Array(Uh[i]*4),4);return M.setUsage(S.DynamicDrawUsage),h.setAttribute("i"+F,M),M});h.instanceCount=0;let r=new S.Mesh(h,B);r.frustumCulled=!1,r.name="bird",r.visible=!1,w.add(r),(Q[n]??=[])[i]={o:r,g:h,A:c,n:0,tri:I.ix.length/3}}let D=1e9,g=0,E=0,e=0,C=So,t=So,o=CB.lfR,s={n:0,tri:0,R:So};return{st:s,off(){o.value=0;for(let n of P)for(let i of Q[n])i.o.visible=!1},on(n,i,I){let h=n.position;if(Math.abs(h.x-D)+Math.abs(h.y-E)+Math.abs(h.z-g)>.22||Math.abs(i-e)>.05){D=h.x,E=h.y,g=h.z,e=i;for(let M of P)for(let j of Q[M])j.n=0;s.n=0;let r=0,F=(C+.6)**2;for(let M of A){let j=M.x-h.x,U=M.z-h.z,d=M.r+C+.6;if(j*j+U*U>d*d)continue;let p=Math.cos(M.ry),f=Math.sin(M.ry),a=M.k;for(let k=0;k<a.length;k+=17){let O=a[k]+a[k+3]*.5,V=a[k+2]+a[k+5]*.5,Z=j+(O*p+V*f)*M.sx,PA=U+(-O*f+V*p)*M.sx,T=M.y+(a[k+1]+a[k+4]*.5)*M.sy-h.y,N=Z*Z+T*T+PA*PA,G=Math.hypot(a[k+3],a[k+4],a[k+5])*.6*M.sx,l=Math.sqrt(N)-G;if(l>C||Z*i+PA*I<-G-.2)continue;let m=l<Th?0:1,BA=Q[a[k+9]]?.[m];if(!BA)continue;if(BA.n>=Uh[m]){r=1;continue}let X=BA.n++*4,[nA,hA,IA,b,W]=BA.A;nA.array[X]=M.x+(a[k]*p+a[k+2]*f)*M.sx,nA.array[X+1]=M.y+a[k+1]*M.sy,nA.array[X+2]=M.z+(-a[k]*f+a[k+2]*p)*M.sx,nA.array[X+3]=a[k+10]*M.sy,hA.array[X]=(a[k+3]*p+a[k+5]*f)*M.sx,hA.array[X+1]=a[k+4]*M.sy,hA.array[X+2]=(-a[k+3]*f+a[k+5]*p)*M.sx,hA.array[X+3]=a[k+11],IA.array[X]=(a[k+6]*p+a[k+8]*f)*M.sx,IA.array[X+1]=a[k+7]*M.sy,IA.array[X+2]=(-a[k+6]*f+a[k+8]*p)*M.sx,IA.array[X+3]=a[k+9],b.array[X]=M.c[0],b.array[X+1]=M.c[1],b.array[X+2]=M.c[2],b.array[X+3]=a[k+12],W.array[X]=a[k+13]*p+a[k+15]*f,W.array[X+1]=a[k+14],W.array[X+2]=-a[k+13]*f+a[k+15]*p,s.n++}}s.tri=0;for(let M of P)for(let j of Q[M]){j.g.instanceCount=j.n,s.tri+=j.n*j.tri;for(let U of j.A)U.clearUpdateRanges(),U.addUpdateRange(0,j.n*4),U.needsUpdate=!0}C=r||s.tri>7e5?Math.max(3.5,C*.96):Math.min(So,C*1.006)}t=Math.min(t+.05,C),s.R=t,o.value=t;for(let r of P)for(let F of Q[r])F.o.visible=F.n>0}}};var jh={R:1.843725546949799,bones:[[0,0,0,-1],[0,1,.33,0],[0,1.385,.58,1],[0,1,-.5,0],[.085,.84,.22,0],[.085,.47,.215,-2],[-.085,.84,.22,0],[-.085,.47,.215,-2],[.09,.9,-.34,0],[.09,.47,-.47,-2],[-.09,.9,-.34,0],[-.09,.47,-.47,-2],[.055,1.47,.6,2],[-.055,1.47,.6,2]],p:window.__GAME_BINS["buf_011.bin"],o:window.__GAME_BINS["buf_012.bin"],c:window.__GAME_BINS["buf_013.bin"],e:window.__GAME_BINS["buf_014.bin"],b:window.__GAME_BINS["buf_015.bin"],u:window.__GAME_BINS["buf_016.bin"],i:window.__GAME_BINS["buf_017.bin"],j:window.__GAME_BINS["buf_018.bin"]};var Rh="./assets/extracted/textures/tex_00.webp";var uh="./assets/extracted/textures/tex_01.webp";var xh={R:.6504651369401357,bones:[[0,0,0,-1],[0,.4,.19,0],[0,.5,.29,1],[0,.375,-.21,0],[.05,.335,.15,0],[.05,.2,.145,-2],[-.05,.335,.15,0],[-.05,.2,.145,-2],[.055,.345,-.17,0],[.055,.165,-.225,-2],[-.055,.345,-.17,0],[-.055,.165,-.225,-2],[.045,.565,.315,2],[-.045,.565,.315,2]],p:window.__GAME_BINS["buf_019.bin"],o:window.__GAME_BINS["buf_020.bin"],c:window.__GAME_BINS["buf_021.bin"],e:window.__GAME_BINS["buf_022.bin"],b:window.__GAME_BINS["buf_023.bin"],u:window.__GAME_BINS["buf_024.bin"],i:window.__GAME_BINS["buf_025.bin"],j:window.__GAME_BINS["buf_026.bin"]};var zh="./assets/extracted/textures/tex_02.webp";var kh="./assets/extracted/textures/tex_03.webp";var dh={R:1.223784022867327,bones:[[0,0,0,-1],[0,.95,.5,0],[0,1,.74,1],[0,.93,-.68,0],[.19,.8,.36,0],[.19,.4,.37,-2],[-.19,.8,.36,0],[-.19,.4,.37,-2],[.19,.78,-.42,0],[.19,.34,-.48,-2],[-.19,.78,-.42,0],[-.19,.34,-.48,-2],[.11,1.12,.8,2],[-.11,1.12,.8,2]],p:window.__GAME_BINS["buf_027.bin"],o:window.__GAME_BINS["buf_028.bin"],c:window.__GAME_BINS["buf_029.bin"],e:window.__GAME_BINS["buf_030.bin"],b:window.__GAME_BINS["buf_031.bin"],u:window.__GAME_BINS["buf_032.bin"],i:window.__GAME_BINS["buf_033.bin"],j:window.__GAME_BINS["buf_034.bin"]};var ph="./assets/extracted/textures/tex_04.webp";var vh="./assets/extracted/textures/tex_05.webp";var Yh={R:.34748296886935987,bones:[[0,0,0,-1],[0,.15,.08,0],[0,.19,.118,1],[0,.125,-.11,0],[.032,.115,.085,0],[.032,.06,.092,-2],[-.032,.115,.085,0],[-.032,.06,.092,-2],[.052,.105,-.045,0],[.052,.05,-.06,-2],[-.052,.105,-.045,0],[-.052,.05,-.06,-2],[.018,.24,.125,2],[-.018,.24,.125,2]],p:window.__GAME_BINS["buf_035.bin"],o:window.__GAME_BINS["buf_036.bin"],c:window.__GAME_BINS["buf_037.bin"],e:window.__GAME_BINS["buf_038.bin"],b:window.__GAME_BINS["buf_039.bin"],u:window.__GAME_BINS["buf_040.bin"],i:window.__GAME_BINS["buf_041.bin"],j:window.__GAME_BINS["buf_042.bin"]};var Gh="./assets/extracted/textures/tex_06.webp";var Nh="./assets/extracted/textures/tex_07.webp";var Sh={R:.6895698334895293,bones:[[0,0,0,-1],[0,.48,.26,0],[0,.55,.39,1],[0,.44,-.4,0],[.105,.33,.22,0],[.105,.17,.225,-2],[-.105,.33,.22,0],[-.105,.17,.225,-2],[.11,.34,-.26,0],[.11,.15,-.29,-2],[-.11,.34,-.26,0],[-.11,.15,-.29,-2],[.06,.655,.4,2],[-.06,.655,.4,2]],p:window.__GAME_BINS["buf_043.bin"],o:window.__GAME_BINS["buf_044.bin"],c:window.__GAME_BINS["buf_045.bin"],e:window.__GAME_BINS["buf_046.bin"],b:window.__GAME_BINS["buf_047.bin"],u:window.__GAME_BINS["buf_048.bin"],i:window.__GAME_BINS["buf_049.bin"],j:window.__GAME_BINS["buf_050.bin"]};var Oh="./assets/extracted/textures/tex_08.webp";var Lh="./assets/extracted/textures/tex_09.webp";var yh={R:.27898119552337103,bones:[[0,0,0,-1],[0,.11,.13,0],[0,.21,.165,1]],p:window.__GAME_BINS["buf_051.bin"],o:window.__GAME_BINS["buf_052.bin"],c:window.__GAME_BINS["buf_053.bin"],e:window.__GAME_BINS["buf_054.bin"],b:window.__GAME_BINS["buf_055.bin"],u:window.__GAME_BINS["buf_056.bin"],i:window.__GAME_BINS["buf_057.bin"],j:window.__GAME_BINS["buf_058.bin"]};var Wh="./assets/extracted/textures/tex_10.webp";var mh="./assets/extracted/textures/tex_11.webp";var bh={R:.1363806030387177,bones:[[0,0,0,-1],[0,.06,.04,0],[0,.09,.055,1]],p:window.__GAME_BINS["buf_059.bin"],o:window.__GAME_BINS["buf_060.bin"],c:window.__GAME_BINS["buf_061.bin"],e:window.__GAME_BINS["buf_062.bin"],b:window.__GAME_BINS["buf_063.bin"],u:window.__GAME_BINS["buf_064.bin"],i:window.__GAME_BINS["buf_065.bin"],j:window.__GAME_BINS["buf_066.bin"]};var Kh="./assets/extracted/textures/tex_12.webp";var Jh="./assets/extracted/textures/tex_13.webp";var Xh={R:.7548101863870115,bones:[[0,0,0,-1],[0,.22,.28,0],[0,.68,.36,1]],p:window.__GAME_BINS["buf_067.bin"],o:window.__GAME_BINS["buf_068.bin"],c:window.__GAME_BINS["buf_069.bin"],e:window.__GAME_BINS["buf_070.bin"],b:window.__GAME_BINS["buf_071.bin"],u:window.__GAME_BINS["buf_072.bin"],i:window.__GAME_BINS["buf_073.bin"],j:window.__GAME_BINS["buf_074.bin"]};var Vh="./assets/extracted/textures/tex_14.webp";var Zh="./assets/extracted/textures/tex_15.webp";var qh={R:.2778407899802149,bones:[[0,0,0,-1],[0,.05,.14,0],[0,0,0,0],[0,0,0,0],[.095,.035,.105,0],[-.095,.035,.105,0],[.09,.035,-.115,0],[-.09,.035,-.115,0]],p:window.__GAME_BINS["buf_075.bin"],o:window.__GAME_BINS["buf_076.bin"],c:window.__GAME_BINS["buf_077.bin"],e:window.__GAME_BINS["buf_078.bin"],b:window.__GAME_BINS["buf_079.bin"],u:window.__GAME_BINS["buf_080.bin"],i:window.__GAME_BINS["buf_081.bin"],j:window.__GAME_BINS["buf_082.bin"]};var _h="./assets/extracted/textures/tex_16.webp";var $h="./assets/extracted/textures/tex_17.webp";var AI={R:.06895317225860476,bones:[[0,0,0,-1]],p:window.__GAME_BINS["buf_083.bin"],o:window.__GAME_BINS["buf_084.bin"],c:window.__GAME_BINS["buf_085.bin"],e:window.__GAME_BINS["buf_086.bin"],b:window.__GAME_BINS["buf_087.bin"],u:window.__GAME_BINS["buf_088.bin"],i:window.__GAME_BINS["buf_089.bin"],j:window.__GAME_BINS["buf_090.bin"]};var BI="./assets/extracted/textures/tex_18.webp";var PI="./assets/extracted/textures/tex_19.webp";var QI={R:1.24988211971835,bones:[],p:window.__GAME_BINS["buf_091.bin"],o:window.__GAME_BINS["buf_092.bin"],c:window.__GAME_BINS["buf_093.bin"],e:window.__GAME_BINS["buf_094.bin"],b:window.__GAME_BINS["buf_095.bin"],u:window.__GAME_BINS["buf_096.bin"],i:window.__GAME_BINS["buf_097.bin"],j:window.__GAME_BINS["buf_098.bin"]};var wI="./assets/extracted/textures/tex_20.webp";var DI="./assets/extracted/textures/tex_21.webp";var gI={R:1.3217082651605425,bones:[],p:window.__GAME_BINS["buf_099.bin"],o:window.__GAME_BINS["buf_100.bin"],c:window.__GAME_BINS["buf_101.bin"],e:window.__GAME_BINS["buf_102.bin"],b:window.__GAME_BINS["buf_103.bin"],u:window.__GAME_BINS["buf_104.bin"],i:window.__GAME_BINS["buf_105.bin"],j:window.__GAME_BINS["buf_106.bin"]};var EI="./assets/extracted/textures/tex_22.webp";var eI="./assets/extracted/textures/tex_23.webp";var CI={R:1.332102960890734,bones:[],p:window.__GAME_BINS["buf_107.bin"],o:window.__GAME_BINS["buf_108.bin"],c:window.__GAME_BINS["buf_109.bin"],e:window.__GAME_BINS["buf_110.bin"],b:window.__GAME_BINS["buf_111.bin"],u:window.__GAME_BINS["buf_112.bin"],i:window.__GAME_BINS["buf_113.bin"],j:window.__GAME_BINS["buf_114.bin"]};var tI="./assets/extracted/textures/tex_24.webp";var oI="./assets/extracted/textures/tex_25.webp";var sI={R:.5129735253929225,bones:[],p:window.__GAME_BINS["buf_115.bin"],o:window.__GAME_BINS["buf_116.bin"],c:window.__GAME_BINS["buf_117.bin"],e:window.__GAME_BINS["buf_118.bin"],b:window.__GAME_BINS["buf_119.bin"],u:window.__GAME_BINS["buf_120.bin"],i:window.__GAME_BINS["buf_121.bin"],j:window.__GAME_BINS["buf_122.bin"]};var nI="./assets/extracted/textures/tex_26.webp";var iI="./assets/extracted/textures/tex_27.webp";var MI={deer_c:Rh,deer_n:uh,fox_c:zh,fox_n:kh,bear_c:ph,bear_n:vh,rabbit_c:Gh,rabbit_n:Nh,capy_c:Oh,capy_n:Lh,duck_c:Wh,duck_n:mh,duckling_c:Kh,duckling_n:Jh,swan_c:Vh,swan_n:Zh,turtle_c:_h,turtle_n:$h,frog_c:BI,frog_n:PI,finch_c:wI,finch_n:DI,macaw_c:EI,macaw_n:eI,egret_c:tI,egret_n:oI,fish_c:nI,fish_n:iI},cI={deer:jh,fox:xh,bear:dh,rabbit:Yh,capy:Sh,duck:yh,duckling:bh,swan:Xh,turtle:qh,frog:AI,finch:QI,macaw:gI,egret:CI,fish:sI},yQ=S.Vector3,Lo=S.Matrix4,Oo=(w,A)=>{let B=atob(w),P=new Uint8Array(B.length);for(let Q=0;Q<B.length;Q++)P[Q]=B.charCodeAt(Q);return new A(P.buffer)},kg=w=>((w+WA/2)%WA+WA)%WA-WA/2,hw={};for(let w in cI){let A=cI[w],B=(P,Q,D,g=!0)=>new S.BufferAttribute(Oo(P,Q),D,g);hw[w]={R:A.R,bones:A.bones,at:{position:B(A.p,Int16Array,3),normal:B(A.o,Int8Array,3),col:B(A.c,Uint8Array,3),ex:B(A.e,Uint8Array,2),bn:B(A.b,Uint8Array,3,!1),uv:new S.BufferAttribute(Oo(A.u,Float32Array),2)},hi:new S.BufferAttribute(Oo(A.i,Uint16Array),1),lo:new S.BufferAttribute(Oo(A.j,Uint16Array),1)}}var aI=(w,A,B=S.InstancedBufferGeometry)=>{let P=new B,Q=hw[w];for(let D in Q.at)P.setAttribute(D,Q.at[D]);return P.setIndex(A?Q.lo:Q.hi),P.boundingSphere=new S.Sphere(new yQ(0,Q.R*.5,0),Q.R*1.35),P},sH=14,fI=`
vec3 bump(vec3 n,vec3 m,float k){vec3 X=dFdx(P),Y=dFdy(P);vec2 a=dFdx(vU),b=dFdy(vU);float d=a.x*b.y-a.y*b.x;if(abs(d)<1e-12)return n;vec3 T=normalize((X*b.y-Y*a.y)*sign(d)),B=normalize((Y*a.x-X*b.x)*sign(d));return normalize(n+(T*(m.x*2.-1.)+B*(m.y*2.-1.))*k);}`,nH=(w,A)=>fB({u:{tC:sB[w+"_c"],tN:sB[w+"_n"],tex:{value:1},B:{value:Array.from({length:sH},()=>new Lo)},RR:hw[w].R,len:A.len,cs:A.cell,gr:A.gr??1,tint:{value:new S.Color(1,1,1)},wet:{value:-9},sheen:A.sheen??.4},side:S.FrontSide,a2c:!0,vs:"attribute vec3 col;attribute vec2 ex;attribute vec3 bn;attribute float sh;varying vec3 vC,vO;varying vec3 vE;uniform mat4 B[14];uniform float RR,len;",vm:`p*=RR;vO=p;vC=col*col;vE=vec3(ex,sh);float l=sh*len*ex.y;vec3 g=n*l;g+=(vec3(0.,-.45,-.8)-n*dot(n,vec3(0.,-.45,-.8)))*l*sh*1.1;p+=g;
 int a=int(bn.x+.5),b=int(bn.y+.5);float w=bn.z/255.;mat4 K=B[a]*(1.-w)+B[b]*w;p=(K*vec4(p,1.)).xyz;n=mat3(K)*n;`,fs:"varying vec3 vC,vO;varying vec3 vE;uniform float len,cs,wet,sheen,gr,tex;uniform vec3 tint;uniform sampler2D tC,tN;"+fI,fm:`
 #ifndef DEPTH
 float h=vE.z,near=distance(cam,P),ao=1.;vec3 al=vC*tint;
 if(tex>.5){vec3 m=texture(tN,vU).rgb;al=texture(tC,vU).rgb*tint*1.12;ao=mix(1.,smoothstep(.0,.9,m.b),.75);if(vE.x<.8)n=bump(n,m,1.15);}
 float px=length(fwidth(P))*.75,z=cs*exp2(max(0.,ceil(log2(max(px/cs,1e-4)))));vec3 q=vO/z;q.z*=.45;float r=hash3(floor(q)+7.),r2=vn(vO.xz*90.+vO.y*70.);
 if(h>.001&&vE.y>.05){vec3 c=fract(q)-.5;c.z*=.6;float e=(1.-h)*.95+.12-length(c)*.62-r*.45;if(vE.y<.08)discard;A=clamp(e*3.2+.35,0.,1.);if(A<.08)discard;}else if(h>.001)discard;
 float s=sunSh(P+n*.03,vec2(0.)),sk=skyVis(P),gl=vE.x;
 if(gl>.8){vec3 rf=reflect(-V,n);col=al*.4*skyC+sunC*s*ggx(n,V,.16)*.10+skyC*sk*(.03+.6*pow(1.-max(dot(n,V),0.),4.))*smoothstep(-.1,.5,rf.y)+vec3(.9)*smoothstep(.93,.97,dot(rf,normalize(vec3(sunD.x,.9,sunD.z))))*sk;}
 else{float w=smoothstep(wet+.10,wet-.02,P.y);al*=mix(1.,.45,w)*mix(vec3(1.),vec3((.72+.56*r)*(.85+.3*r2)),gr*(1.-.65*tex));float oc=mix(1.,.62+.5*h,vE.y)*ao;float nl=dot(n,sunD),d=max(nl*.82+.18,0.);vec3 f=pow(1.-max(dot(n,V),0.),3.)*al*(sunC*s*.35*max(dot(-V,sunD)*.6+.4,0.)+skyC*sk*.5);
  col=(al*(sunC*s*d+amb(n,P,1.)*1.45+vec3(.25,.3,.12)*sk*max(-n.y,0.)))*oc+f*vE.y*sheen*2.+(sunC*s*ggx(n,V,mix(.55,.3,max(w,gl)))*(.015+.05*max(w,gl))+skyC*sk*.05*max(w,gl)*max(n.y,0.));}
 #endif`}),iH={},ri=(w,A,B)=>{let P=aI(w,B);return P.setAttribute("sh",new S.InstancedBufferAttribute(Float32Array.from({length:A},(Q,D)=>A>1?D/(A-1):0),1)),P.instanceCount=A,P},cH={deer:{len:.02,cell:.005,n:10},fox:{len:.03,cell:.0042,n:14},bear:{len:.055,cell:.0085,n:16},rabbit:{len:.012,cell:.0028,n:12},capy:{len:.022,cell:.006,n:12,sheen:.3},duck:{len:.004,cell:.0036,n:6,gr:.45},duckling:{len:.01,cell:.0026,n:10,sheen:.8},swan:{len:.006,cell:.007,n:6,sheen:.5,gr:.22},turtle:{len:0,cell:.01,n:1},frog:{len:0,cell:.01,n:1}},Fi=w=>fB({u:{RR:w.R,tC:sB[w.k+"_c"],tN:sB[w.k+"_n"]},def:w.far?{}:{TEX:1},a2c:!0,side:S.DoubleSide,vs:"attribute vec3 col;attribute vec2 ex;attribute vec3 c0,c1,c2;attribute vec4 fl;varying vec3 vC,vO;varying vec2 vE;uniform float RR;",vm:w.vm,fs:"varying vec3 vC,vO;varying vec2 vE;uniform sampler2D tC,tN;"+fI,fm:`
 #ifndef DEPTH
 float s=sunSh(P,vec2(0.)),sk=skyVis(P);vec3 fn=n;float fe=step(1.5,vU.x);if(fe>.5?dot(fn,V)<0.:!gl_FrontFacing)fn=-fn;vec3 al=vC;
 if(vU.x>1.5){float id=floor((vU.x-2.)*.5),u=vU.x-2.-id*2.,v=vU.y,ax=abs(u-.5)*2.,rn=fract(id*.618);float sh=smoothstep(.12,.03,ax)*smoothstep(1.,.6,v);float nt=vn(vec2(id*7.+sign(u-.5)*3.,v*16.));if(ax>1.02-.16*smoothstep(.62,.9,nt)-smoothstep(.80,1.,v)*(.25+.35*ax))A=.0;if(A<.1)discard;float fw=fwidth(v)*46.,br=sin((v-ax*.22)*150.+rn*9.)*clamp(1.2-fw*.5,0.,1.);al*=(.84+.26*rn)*(1.+br*.10)*mix(.78,1.10,smoothstep(1.,.55,ax));al=mix(al,al*.45+vec3(.05,.04,.03),sh*.7);fn=normalize(fn+normalize(cross(fn,V)+.001)*br*.06);}
 #ifdef TEX
 else{vec3 m=texture(tN,vU).rgb;al*=vE.x>.7?vec3(1.):texture(tC,vU).rgb*1.55*mix(1.,smoothstep(0.,.9,m.b),.7);if(vE.x<.7)fn=bump(fn,m,1.1);}
 #endif
 float nl=dot(fn,sunD);col=al*(sunC*s*(max(nl*.85+.15,0.)+${w.tr}*vE.y*max(-nl,0.))+amb(fn,P,1.)*1.4)+sunC*s*ggx(fn,V,${w.ro})*${w.sp}*(1.+vE.x*2.)+skyC*sk*pow(1.-max(dot(fn,V),0.),4.)*mix(.12,.03,fe);
 #endif`}),Mi=`p*=RR;vO=p;vec3 m=col*col;vC=m.r*c0+m.g*c1+m.b*c2;if(m.r+m.g+m.b<.02)vC=ex.x>.7?vec3(.012):c2*.25+vec3(.03);if(min(m.r,min(m.g,m.b))>.5)vC=vec3(.85);vE=ex;
 float ax=abs(p.x),sg=sign(p.x),k=smoothstep(.10,.22,ax)*step(-.45,p.z);if(k>0.){float a=fl.x,b=fl.y,u=ax-.10,i=min(u,.42),j=max(u-.42,0.);float fo=fl.z;i*=1.-fo*.45;j*=1.-fo*.75;vec2 q=vec2(.10+i*cos(a)+j*cos(a+b),i*sin(a)+j*sin(a+b));float th=p.y-.045;p.x=sg*mix(ax,q.x-sin(a)*th,k);p.y=mix(p.y,.045+q.y+cos(a)*th,k);p.z-=fo*(i+j*2.2)*.5*k-abs(b)*j*.2;n=normalize(mix(n,vec3(n.x*cos(a)-sg*n.y*sin(a),n.y*cos(a)+sg*n.x*sin(a),n.z),k));}
 p.x*=1.;W=M*vec4(p,1.);`,ai=(w,A,B,P,Q="bird")=>{let D=aI(w,A),g=new S.InstancedMesh(D,P,B);g.frustumCulled=!1,g.name=Q,g.count=0,g.instanceMatrix.setUsage(S.DynamicDrawUsage);for(let[E,e]of[["c0",3],["c1",3],["c2",3],["fl",4]]){let C=new S.InstancedBufferAttribute(new Float32Array(B*e),e);C.setUsage(S.DynamicDrawUsage),D.setAttribute(E,C)}return g},hH=[[[.75,.04,.02],[.8,.1,.04],[.16,.02,.02]],[[.03,.16,.75],[.75,.8,.85],[.03,.09,.42]],[[.9,.62,.03],[.95,.8,.2],[.1,.09,.05]],[[.86,.86,.84],[.92,.92,.9],[.6,.62,.66]],[[.04,.42,.4],[.85,.4,.1],[.02,.16,.32]],[[.2,.12,.06],[.8,.34,.1],[.12,.075,.045]]],hI=[[[.72,.02,.015],[.75,.03,.02],[.03,.14,.62]],[[.02,.17,.7],[.92,.55,.02],[.02,.12,.55]],[[.1,.45,.05],[.35,.6,.06],[.05,.2,.5]]],II=[[[.9,.9,.88],[.92,.92,.9],[.88,.89,.9]]],rI=[[[.85,.18,.02],[.92,.8,.7],[.9,.45,.2]],[[.88,.86,.8],[.92,.9,.86],[.85,.6,.45]],[[.9,.5,.04],[.95,.75,.3],[.9,.6,.15]],[[.1,.14,.1],[.55,.58,.48],[.22,.25,.16]]],FI=[[[.16,.17,.07],[.72,.7,.6],[.35,.22,.1]],[[.3,.16,.1],[.78,.55,.45],[.45,.16,.1]]],HI=(w,A)=>{let B=aB(515),P=[],Q=new Lo,D=new S.Quaternion,g=new S.Euler(0,0,0,"YXZ"),E=new yQ,e=new yQ,C=new Lo,t=new Lo,o=(v,_,iA,u={})=>{let QA=cH[v],J=iH[v]??=[ri(v,QA.n,0),ri(v,Math.max(1,Math.round(QA.n*.5)),0),ri(v,Math.min(2,QA.n),1)],$=nH(v,QA),wA=new S.Mesh(J[2],$);wA.name="bird",wA.visible=!1,w.add(wA);let rA=.9+B()*.22;$.uniforms.tint.value.setRGB(rA*(1+(B()-.5)*.08),rA,rA*(1-(B()-.5)*.08));let TA={k:v,m:wA,B:$.uniforms.B.value,wet:$.uniforms.wet,G3:J,s0:_,d0:iA,s:_,d:iA,yaw:0,z:(u.z||1)*(.94+B()*.12),ph:B()*50,al:0,fl:0,g:0,y:null,...u};return P.push(TA),TA},s=v=>v*WA,n=(v,_,iA)=>_*(eB(v,_)+iA),i=(v,_,iA,u,QA)=>{let J=s(_);return o(v,J,n(J,iA,u),{sd:iA,e:u,...QA})};for(let[v,_]of[[.012,1],[.512,-1],[.548,1],[.6,-1],[.668,1],[.752,1],[.815,1],[.905,1],[.955,-1],[.984,1],[.53,1],[.782,1],[.862,1],[.97,-1]])i("deer",v,_,-1,{act:"drink",yo:_*1.15,z:1.12}),B()<.75&&i("deer",v+.0046,_,-.3,{act:"graze",yo:_*(B()<.5?.5:2.3),z:.88});for(let[v,_]of[[.537,1],[.735,1],[.872,1],[.99,-1],[.006,-1]])i("fox",v,_,-.28,{act:"walk",rg:5,v:1.25,z:1.4});for(let[v,_]of[[.588,1],[.634,-1],[.692,1]])i("bear",v,_,-1.05,{act:v==.634?"walk":"fish",rg:4,v:.75,yo:_*1.3});for(let v of[.004,.506,.524,.56,.747,.79,.842,.884,.924,.948,.966,.992]){let _=v>.74&&v<.94?1:B()<.5?-1:1,iA=1+(B()*2.6|0);for(let u=0;u<iA;u++)i("rabbit",v+u*.0012,_,-.22+B()*.25,{act:"nibble",yo:B()*XA,z:1.6})}for(let[v,_,iA]of[[.06,-1,3],[.088,1,3],[.112,-1,2],[.136,1,3]])for(let u=0;u<iA;u++){let QA=u%3;i("capy",v+u*.0019,_,[-.15,-1.6,.25][QA],{act:["graze2","swim","sit"][QA],yo:_*(1.3-u*.6),z:QA==2?.8:1.05})}for(let v of[.05,.075,.1,.125,.36,.415,.47,.8,.87])for(let _=0;_<2;_++){let iA=B()<.5?-1:1,u=s(v+_*.003);o("turtle",u,iA*(2.1+B()*Math.min(2,eB(u,iA)-3)),{act:"float",rg:2.2,v:.22,z:1.5,sw:-.055})}for(let v of[.045,.056,.07,.083,.095,.107,.119,.131,.143,.52,.553,.96])i("frog",v,B()<.5?-1:1,.16,{act:"frog",yo:B()*XA,z:1.7});let I=(v,_,iA,u,QA,J)=>{let $=s(_),wA=o(v,$,iA*u,{act:"float",rg:3.5,v:.35,...J});for(let rA=0;rA<QA;rA++)o(J.kid||v,$,iA*u,{act:"float",lead:wA,lag:J.kid?.46+rA*.29:.8+rA*.75,side:J.kid?(rA%2-.5)*.14:rA%2?.55:-.55,v:.35,sw:J.kid?-.004:J.sw,z:J.kid?1.1:J.z})};for(let[v,_]of[[.508,1],[.555,-1],[.95,1],[.996,-1],[.835,1]])I("duck",v,_,3.1,6,{kid:"duckling",sw:-.026,z:1.5});for(let[v,_,iA]of[[.385,-1,4],[.448,-1,4.6],[.775,-1,4.6],[.895,-1,4.8]])I("duck",v,_,iA,3,{sw:-.026,z:1.5});for(let[v,_,iA]of[[.425,-1,4.6],[.468,-1,4.4],[.792,-1,4.4],[.826,-1,5.6],[.856,-1,4.5],[.885,-1,6.5]])I("swan",v,_,iA,1,{sw:-.06,z:1.1,rg:4});let h=[["finch",112,Mi,.5,.012,.6],["macaw",12,Mi,.45,.012,.45],["egret",12,Mi,.55,.01,1.1]].map(([v,_,iA,u,QA,J])=>{let $={k:v,R:hw[v].R,vm:iA,ro:u,sp:QA,tr:J},wA=ai(v,0,_,Fi($)),rA=ai(v,1,_,Fi({...$,far:1}));return w.add(wA,rA),{k:v,n:_,hi:wA,lo:rA}}),c=[],r=(v,_,iA,u,QA)=>{let J=[];for(let wA=0;wA<_;wA++)J.push({o:new yQ((B()-.5)*2,(B()-.5)*1.1,(B()-.5)*3.4),f:B()*XA,w:.8+B()*.5,c:null,p:new yQ,q:new yQ,h:0,dv:new yQ});let $={k:v,a:J,pal:iA,z:u,rule:QA,s:-1e4,d:0,y:4,v:0,on:0};return c.push($),$};for(let v=0;v<16;v++)r("finch",7,hH,.3,()=>1).pal2=v<7;r("macaw",5,hI,.4,v=>VP(v)>.35||iw(v)>.5||sC(v)>.5),r("macaw",4,hI,.4,v=>VP(v)>.35||iw(v)>.5),r("egret",5,II,.55,v=>Ei(v)>.4||XB(v)>.4||GB(v)>.3),r("egret",4,II,.55,v=>GB(v)>.3||XB(v)>.4);let F=Math.random,M=(v,_,iA)=>{let u=v.k=="finch",QA=_+(iA?-6+F()*70:48+F()*24);v.on=v.rule(QA)?1:0,v.s=QA,v.back=u?F()<.42:F()<.3,v.v=v.back?-(3+F()*3):u?7.2+F()*5:5+F()*2.6,!v.back&&!iA&&F()<.45&&(v.s=_-14,v.v=12.5+F()*2.5,v.on=v.rule(v.s+20)?1:0),v.sd=F()<.5?-1:1,v.e=F(),v.co=v.pal2||!u&&F()<.5,v.co&&(v.back=0,v.v=9.6+(F()-.5)*2.2,v.s=_+(iA?5+F()*24:F()<.5?-13:34+F()*12),v.v=v.s<_?12.2:v.v-(iA?0:1.6),v.on=v.rule(v.s+8)?1:0,v.e*=.55,v.sd=v.sn=-(v.sn||v.sd)),v.y=u?1.8+F()*4.2:3.4+F()*3.8,v.cr=F()*XA,v.wv=.25+F()*.4;let J=v.pal,$=F()*J.length|0;for(let wA of v.a)wA.c=J[u&&F()<.75?$:F()*J.length|0],wA.new=1},j=[],U=(v,_,iA,u,QA)=>{v.setMatrixAt(_,iA);let J=v.geometry.attributes;J.c0.array.set(u[0],_*3),J.c1.array.set(u[1],_*3),J.c2.array.set(u[2],_*3),J.fl.array.set(QA,_*4)},d=(v,_)=>{if(v.count=_,v.visible=_>0,!!_){v.instanceMatrix.needsUpdate=!0;for(let iA of["c0","c1","c2","fl"])v.geometry.attributes[iA].needsUpdate=!0}},p=Fi({k:"fish",R:hw.fish.R,ro:.28,sp:.05,tr:.4,vm:"p*=RR;vO=p;vec3 m=col*col;vC=m.r*c0+m.g*c1+m.b*c2;if(m.r+m.g+m.b<.02)vC=vec3(.01);vE=ex;float k=smoothstep(.3,-.5,p.z);p.x+=sin(p.z*5.+fl.x)*(.02+.12*k)*fl.y;W=M*vec4(p,1.);"}),f=110,a=ai("fish",0,f,p);w.add(a);let k=[];for(let v=0;v<22;v++){let _=.006+v/22+B()*.02;if(_%=1,iw(s(_))>.6&&B()<.5)continue;let iA=s(_),u=B()<.5?-1:1,QA=4+(B()*4|0);k.push({s:iA,d:u*(1.2+B()*1.6),n:QA,k:XB(iA)>.2||iw(iA)>.4?FI:rI,a:Array.from({length:QA},()=>({o:[(B()-.5)*2.6,(B()-.5)*1.5,B()],p:B()*XA,z:.34+B()*.24,c:B()*4|0}))})}let O=Array.from({length:3},()=>({t:9,T:1,w:2+B()*3,s:0,d:0,h:1,v:1,dir:1})),V=70,Z=new S.InstancedMesh(new S.SphereGeometry(1,6,5),fB({fm:`
#ifndef DEPTH
float f=pow(1.-abs(dot(n,V)),2.);col=mix(vec3(.3,.55,.55),vec3(1.1,1.3,1.4),f)+sunC*ggx(n,V,.12)*.08;
#endif`}),V),PA=Array.from({length:V},()=>({p:new yQ(0,-9,0),v:new yQ,r:0}));Z.frustumCulled=!1,Z.name="bird",Z.visible=!1,w.add(Z);let T=0,N=(v,_,iA)=>{for(let u=0;u<16;u++){let QA=PA[T=(T+1)%V],J=F()*XA,$=F();QA.p.set(v,.02,_),QA.v.set(Math.cos(J)*$*1.2*iA,(1.2+F()*2.2*(1-$*.5))*iA,Math.sin(J)*$*1.2*iA),QA.r=(.006+F()*.016)*Math.sqrt(iA)}},G=40,l=(v,_="")=>{let iA=new S.InstancedBufferGeometry,u=new S.PlaneGeometry(1,1);u.rotateX(-Math.PI/2),iA.index=u.index;for(let J in u.attributes)iA.setAttribute(J,u.attributes[J]);let QA=new S.InstancedMesh(iA,fB({a2c:!0,fm:v,fs:"varying float vA;",vs:"attribute float am;varying float vA;"+_,vm:"vA=am;"}),G);return iA.setAttribute("am",new S.InstancedBufferAttribute(new Float32Array(G),1)),QA.frustumCulled=!1,QA.name="bird",QA.visible=!1,w.add(QA),QA},m=l(`
#ifndef DEPTH
vec2 q=vU*2.-1.;float y=q.y*.5+.5,a=abs(q.x),b=.10+(1.-y)*.80,wv=vn(P.xz*9.+t*.6),l=smoothstep(.20,.0,abs(a-b+(wv-.5)*.12))*(.35+.65*smoothstep(.35,.75,vn(vec2(y*13.+t*1.5,a*4.)))),k=l*smoothstep(0.,.7,y)*smoothstep(1.,.85,y);A=k*vA*.55;if(A<.10)discard;col=skyC*skyVis(P)*.75+sunC*sunSh(P,vec2(0.))*.10;
#endif`),BA=l(`
#ifndef DEPTH
vec2 q=vU*2.-1.;A=smoothstep(1.,.1,length(q))*.75*vA;if(A<.08||P.y<.0)discard;col=vec3(.020,.028,.010);
#endif`),X=(v,_,iA,u=0,QA=0,J=0,$=0)=>{let wA=hw[v.k].bones[_];if(!wA)return;let rA=wA[3]==-2?_-1:wA[3];g.set(iA,u,QA),C.makeRotationFromEuler(g),E.set(wA[0],wA[1],wA[2]).applyMatrix4(C),C.setPosition(wA[0]-E.x,wA[1]-E.y+J,wA[2]-E.z+$),rA>=0?v.B[_].multiplyMatrices(v.B[rA],C):v.B[_].copy(C)},nA=(v,_,iA,u)=>{let QA=[0,Math.PI,Math.PI*1.1,.1*Math.PI];for(let J=0;J<4;J++){let $=u?_+(J<2?0:2.4)+J%2*.35:_+QA[J],wA=-Math.sin($)*.42*iA*(u?1.5:1),rA=Math.max(0,Math.cos($))*.85*iA;X(v,4+J*2,wA+(J<2?0:-0)),X(v,5+J*2,J<2?rA:rA*.9)}},hA=(v,_,iA)=>{let u=_+v.ph,QA=Math.sin(u*1.7)*.008,J=0,$=0,wA=0,rA=0,TA=QA*.4,R=0,RA=0,zA=0,x=0,H=v.al;if(hw[v.k].bones.length>10){let DA=v.act=="drink"?1:v.act=="graze"||v.act=="graze2"?$A(-.35,.1,Math.sin(u*.33))*1:v.act=="fish"?$A(-.2,.3,Math.sin(u*.8)):0,gA=DA*(1-H),EA={deer:[1.72,.1],bear:[.75,.25],capy:[.62,.35],fox:[.35,.2],rabbit:[.35,.25]}[v.k];J=EA[0]*gA,wA=EA[1]*gA-.12*H+Math.sin(u*3.1)*.03*gA,TA+=(v.act=="drink"?.1:.03)*gA,$=dA(Math.sin(u*.41)*.3*(1-gA),v.lookY||0,H*.8),rA=$*.6,zA=v.mv||0,x=v.hop;let kA=zA*(x?1:.75);x?(TA+=Math.sin(v.g+.6)*.16*zA,RA=Math.max(0,Math.sin(v.g))*.3*zA*(v.k=="rabbit"?.55:1)):RA=Math.abs(Math.sin(v.g))*.012*zA,X(v,0,TA,0,Math.sin(v.g)*.02*zA,RA);let CA=v.k=="deer"?gA*.16:0;X(v,1,J-.05*zA,$*.6,0,-CA*.4,CA*.6),X(v,2,wA-J*.12*0+(v.k=="deer"?-gA*.35:0),rA,Math.sin(u*.7)*.03,0,0);let lA=Math.pow(Math.max(0,Math.sin(u*2.3)),16);X(v,3,v.k=="fox"?-.12+Math.sin(u*1.2)*.08:H*-1.1,v.k=="fox"?Math.sin(u*1.4)*.3:Math.sin(u*19)*.5*lA,0);let pA=Math.pow(Math.max(0,Math.sin(u*1.9)),24);if(X(v,12,-.35*H+.4*pA,.35*H,Math.sin(u*30)*.22*pA),X(v,13,-.35*H,-.35*H,Math.sin(u*26+2)*.2*Math.pow(Math.max(0,Math.sin(u*1.3+2)),24)),v.act=="swim")nA(v,u*3,.6,0);else if(v.act=="sit")for(let FA=0;FA<4;FA++)X(v,4+FA*2,-1.15),X(v,5+FA*2,FA<2?1.2:.2);else nA(v,v.g,kA,x);v.k=="deer"&&v.act=="drink"&&!zA&&(X(v,4,-.2*gA,0,.1*gA),X(v,6,.12*gA,0,-.1*gA),X(v,5,.02),X(v,7,.02))}else if(v.k=="frog")X(v,0,v.jp?-.5+v.jp*.9:Math.sin(u*4)*.02);else if(v.k=="turtle"){X(v,0,Math.sin(u*.8)*.05,0,Math.sin(u*.6)*.04),X(v,1,-.25+Math.sin(u*.5)*.2,Math.sin(u*.37)*.35);for(let DA=0;DA<4;DA++){let gA=DA%2?-1:1;X(v,4+DA,0,gA*(Math.sin(u*2.6+(DA>1?Math.PI:0)+DA%2*Math.PI)*.5),gA*Math.sin(u*2.6+DA)*.25)}}else{let DA=v.k=="duck"?$A(.9,.97,Math.sin(u*.37)):0,gA=v.k=="swan"?$A(.8,.95,Math.sin(u*.27)):0;X(v,0,Math.sin(u*1.6)*.03+DA*1.15,Math.sin(u*.5)*.05,Math.sin(u*1.2)*.035,Math.sin(u*1.6)*.006-DA*.02),X(v,1,gA*1.35+DA*.4+Math.sin(u*3.2)*.04,Math.sin(u*.43)*.35*(1-gA)),X(v,2,-gA*.7+Math.sin(u*3.2+1)*-.05,Math.sin(u*.61)*.5)}},IA={vis:0,birds:0},b=1,W=0;return{upd:(v,_,iA,u)=>{if(Math.abs(kg(iA.s-W))>30){b=1;for(let R of P)R.al=R.mv=0,R.hop=0,R.fl=0,R.jp=0,R.s=R.s0,R.d=R.d0,R.y=null,R.gone=0}W=iA.s;let QA=iA.mode=="play",J=0,$=0;IA.vis=0;for(let R of P){let RA=kg(R.s0-iA.s);if(R.on=RA>-16&&RA<72,!R.on){R.m.visible=!1,(R.fl||R.gone)&&(R.fl=0,R.gone=0,R.jp=0,R.s=R.s0,R.d=R.d0,R.al=R.mv=R.hop=0,R.y=null);continue}let zA=v+R.ph,x=R.d<0?-1:1,H=kg(R.s-iA.s),y=0,DA=0,gA,EA,kA=AB(R.s,R.d);if(R.act=="float"){let lA=R.lead,pA=lA?(v+lA.ph)*lA.v/lA.rg-R.lag/lA.rg:zA*R.v/R.rg,FA=lA?lA.rg:R.rg,xA=lA?lA.s0:R.s0,NA=lA?lA.d0:R.d0,K=eB(xA,x)*x,sA=Math.min(Math.abs(K-NA)*.6,1.1),cA=gB=>[xA+Math.sin(gB)*FA,NA+Math.sin(gB*2)*sA*.8],[L,fA]=cA(pA),[jA,vA]=cA(pA+.06);R.s=L,R.d=fA;let UA=AB(L,fA),MA=UA.x,OA=UA.z,VA=AB(jA,vA,0,{});gA=Math.atan2(VA.x-MA,VA.z-OA),E.set(Math.cos(gA),0,-Math.sin(gA));let DB=R.side||0;kA.x=MA+E.x*DB,kA.z=OA+E.z*DB,EA=(R.sw||0)*(R.z||1)+Math.sin(zA*1.9)*.006,QA&&H<8&&H>0&&R.k!="turtle"&&(R.al=dA(R.al,1,_*3)),R.wet.value=.01,J<G&&(Q.compose(E.set(kA.x-Math.sin(gA)*(R.k=="swan"?.75:.34)*R.z,.012,kA.z-Math.cos(gA)*(R.k=="swan"?.75:.34)*R.z),D.setFromEuler(g.set(0,gA+Math.PI,0)),e.set(1,1,1).multiplyScalar(R.k=="swan"?1.9:R.k=="duckling"?.42:.95)),m.setMatrixAt(J,Q),m.geometry.attributes.am.array[J++]=R.k=="turtle"?.35:.8)}else{let lA=Math.atan2(kA.tx,kA.tz);gA=lA+(R.yo||0);let pA=QA&&H<(R.k=="rabbit"?10:R.k=="frog"?6.5:13)&&H>-4;if(R.al=dA(R.al,pA&&R.k!="bear"&&R.k!="capy"?1:R.k=="bear"&&pA?.8:0,1-Math.exp(-_*7)),R.lookY=FB(Math.atan2(Math.sin(lA+Math.PI-gA),Math.cos(lA+Math.PI-gA)),-1.1,1.1),R.act=="walk"){let NA=zA*R.v/R.rg,K=Math.asin(Math.sin(NA))/1.5708,sA=Math.cos(NA)>0?1:-1;R.s=R.s0+K*R.rg,R.d=x*(eB(R.s,x)+R.e),R.tr=dA(R.tr??sA,sA,1-Math.exp(-_*2.5)),gA=lA+(sA>0?0:Math.PI)*0+Math.acos(FB(R.tr,-1,1))*x,R.mv=1,R.g+=_*R.v*(R.k=="bear"?3.4:7.5)}if((R.k=="deer"||R.k=="rabbit")&&R.act!="walk"&&(QA&&H<(R.k=="rabbit"?8:8.5)&&H>-6&&(R.fl=1),R.fl)){let NA=R.k=="rabbit"?3.6:4.6;R.mv=dA(R.mv||0,1,1-Math.exp(-_*6)),R.hop=1,R.g+=_*(R.k=="rabbit"?13:9),Math.abs(R.d)-eB(R.s,x)<13?(R.s+=NA*.72*R.mv*_,R.d+=x*NA*.62*R.mv*_):R.gone=1,gA=lA-x*.75}if(R.k=="frog"&&(QA&&H<5.5&&H>-3&&!R.fl&&(R.fl=1,R.jt=0),R.fl)){R.jt+=_;let NA=R.jt/.55;if(NA<1)R.d=R.d0-x*NA*1.3,R.jp=Math.max(.01,NA),EA=Math.sin(NA*Math.PI)*.42,gA=lA+x*1.57;else{if(!R.gone){let K=AB(R.s,R.d);N(K.x,K.z,.8)}R.gone=1}}R.yw=R.yw===void 0||R.y===null?gA:R.yw+Math.atan2(Math.sin(gA-R.yw),Math.cos(gA-R.yw))*(1-Math.exp(-_*6)),gA=R.yw,AB(R.s,R.d,0,kA);let FA=ZB(R.s,R.d),xA=R.act=="swim"?-.4*R.z:R.act=="sit"?FA-.17*R.z:Math.max(FA-.02,-.42);if(EA=R.jp&&!R.gone?Math.max(FA,0)+(EA||0):R.y===null?xA:dA(R.y,xA,1-Math.exp(-_*12)),R.jp||(R.y=EA),R.wet.value=FA<.12?.04:-9,$<G&&R.act!="swim"&&FA>-.05&&R.k!="frog"){let NA=R.z*(R.k=="bear"?2.3:R.k=="deer"?1.5:R.k=="capy"?1.15:R.k=="fox"?1:.5);Q.compose(E.set(kA.x,FA+.05,kA.z),D.setFromEuler(g.set(0,gA,0)),e.set(NA*.55,1,NA)),BA.setMatrixAt($,Q),BA.geometry.attributes.am.array[$++]=1-(R.hop?.5*R.mv:0)}}if(R.gone){R.m.visible=!1;continue}R.m.position.set(kA.x,EA,kA.z),R.m.rotation.set(0,gA,0),R.m.scale.setScalar(R.z);let CA=R.m.position.distanceTo(u.position)/Math.max(.35,hw[R.k].R*R.z);R.dc=CA,R.m.visible=!0,R.lo=CA>22?2:CA>9?1:0,hA(R,v,_),IA.vis++}m.count=J,m.visible=J>0,m.instanceMatrix.needsUpdate=!0,m.geometry.attributes.am.needsUpdate=!0,BA.count=$,BA.visible=$>0,BA.instanceMatrix.needsUpdate=!0,BA.geometry.attributes.am.needsUpdate=!0;let wA=h.map(()=>[0,0]);IA.birds=0;for(let R of c){let RA=kg(R.s-iA.s);if((b||RA<-22||RA>84||R.co&&iA.mode=="play"&&RA>50||R.s<-9e3)&&M(R,iA.s,b||R.s<-9e3),R.s+=(R.co&&iA.mode!="play"?3:R.v)*_,RA=kg(R.s-iA.s),!R.on)continue;let zA=h.findIndex(CA=>CA.k==R.k),x=R.k=="finch",H=x?1:1.7,y=eB(R.s,R.sd),DA=VB(R.s,R.sd)>2?y-.9:y+(GB(R.s)>.3&&R.sd<0?0:1.2),gA=x?2.3:3.1,EA=R.sd*FB(gA+R.e*(DA-gA)+Math.sin(v*R.wv+R.cr)*.9,gA,Math.max(gA,DA)),kA=R.y+Math.sin(v*.5+R.cr)*.7;R.D=dA(R.D??EA,EA,b?1:1-Math.exp(-_*2)),Math.sign(R.D)!=R.sd&&(R.D=EA);for(let CA of R.a){let lA=v*CA.w+CA.f,pA=CA.o.x*H+Math.sin(lA*1.3)*.45*H,FA=CA.o.y*H+Math.sin(lA*1.9)*.3,xA=CA.o.z*H+Math.sin(lA*.9)*.9,NA=R.D+pA;NA*R.sd<1.7&&(NA=R.sd*(1.7+(1.7-NA*R.sd)*.4));let K=Math.max(1.25,kA+FA),sA=AB(R.s+xA,NA,K);CA.q.set(sA.x,K,sA.z),CA.new?(CA.p.copy(CA.q),CA.new=0,CA.dv.set(sA.tx*Math.sign(R.v),0,sA.tz*Math.sign(R.v))):(E.subVectors(CA.q,CA.p).multiplyScalar(1/Math.max(_,.001)),E.lengthSq()<900&&CA.dv.lerp(E,1-Math.exp(-_*7)),CA.p.copy(CA.q));let cA=Math.atan2(CA.dv.x,CA.dv.z),L=Math.hypot(CA.dv.x,CA.dv.z),fA=-FB(Math.atan2(CA.dv.y,L+1),-.7,.7),jA=Math.atan2(Math.sin(cA-CA.h),Math.cos(cA-CA.h));CA.h=cA,CA.rl=dA(CA.rl||0,FB(-jA/Math.max(_,.004)*.35,-.8,.8),.1);let vA,UA,MA=0;if(x){let DB=$A(-.55,-.25,Math.sin(lA*2.6)),gB=v*31*CA.w+CA.f*9;vA=dA(.12,Math.sin(gB)*.95+.12,DB),UA=dA(.05,Math.cos(gB)*-.55,DB),MA=(1-DB)*.75}else if(R.k=="macaw"){let DB=v*13.5*CA.w+CA.f*9;vA=Math.sin(DB)*.72+.1,UA=-Math.cos(DB)*.45}else{let DB=$A(-.3,.2,Math.sin(lA*.55)),gB=v*8.2*CA.w+CA.f*9;vA=dA(.1,Math.sin(gB)*.62+.1,DB),UA=dA(-.1,-Math.cos(gB)*.42,DB)}Q.compose(E.set(CA.q.x,CA.q.y-(x||R.k=="macaw"?vA*.02:vA*.06),CA.q.z),D.setFromEuler(g.set(fA,cA,CA.rl)),e.setScalar(R.z*(.9+CA.w*.12)));let OA=CA.q.distanceTo(u.position)<(x?6:13)?0:1,VA=OA?h[zA].lo:h[zA].hi;U(VA,wA[zA][OA]++,Q,CA.c,[vA,UA,MA,0]),IA.birds++}}h.forEach((R,RA)=>{d(R.hi,wA[RA][0]),d(R.lo,wA[RA][1])});let rA=0;for(let R of k){let RA=kg(R.s-iA.s);if(RA<-10||RA>34)continue;let zA=QA?$A(5,0,Math.abs(RA-1)):0;R.run=dA(R.run||0,zA,1-Math.exp(-_*3)),R.a.forEach((x,H)=>{if(rA>=f-3)return;let y=v*.45+x.p,DA=R.s+x.o[0]+Math.sin(y)*1.1,gA=R.d+x.o[1]+Math.cos(y*.8)*.5+Math.sign(R.d)*R.run*1.2,EA=DA+Math.cos(y)*.5,kA=.35+.65*Math.abs(Math.cos(y)),CA=Math.cos(y)>=0?1:-1,lA=ZB(DA,gA),pA=FB(-.22-x.o[2]*.4,lA+.14,-.14),FA=AB(DA,gA,pA);if(lA>-.3)return;x.y=dA(x.y??CA,CA,1-Math.exp(-_*3));let xA=Math.atan2(FA.tx,FA.tz)+Math.acos(FB(x.y,-1,1))+Math.sin(y*2)*.25;Q.compose(E.set(FA.x,pA,FA.z),D.setFromEuler(g.set(0,xA,0)),e.setScalar(x.z)),U(a,rA++,Q,R.k[x.c%R.k.length],[-v*(7+9*R.run)-x.p*7,.7+R.run*.6,0,0])})}for(let R of O){if(R.w-=_,R.t>R.T&&R.w<0){let RA=iA.s+9+F()*16,zA=XB(RA),x=GB(RA);R.w=zA>.3?.7+F()*1.4:x>.3?2+F()*3:4+F()*6;let H=F()<.5?-1:1;if(R.s=RA,R.d=H*(2.1+F()*(eB(RA,H)-3)*(x>.3&&H<0?.35:1)),ZB(RA,R.d)>-.45)continue;R.t=0,R.T=.75+F()*.2,R.h=.7+F()*.7,R.dir=zA>.3||F()<.5?-1:1,R.c=zA>.3?FI[1]:rI[F()*4|0];let y=AB(R.s,R.d);N(y.x,y.z,1),R.o=0}if(R.t<=R.T){R.t+=_;let RA=R.t/R.T,zA=R.s+R.dir*RA*1.7,x=4*RA*(1-RA)*R.h-.12,H=AB(zA,R.d,x),y=-Math.atan2(4*(1-2*RA)*R.h,1.7);Q.compose(E.set(H.x,x,H.z),D.setFromEuler(g.set(y,Math.atan2(H.tx*R.dir,H.tz*R.dir),.3)),e.setScalar(.62)),U(a,rA++,Q,R.c,[-v*26,1.1,0,0]),RA>=1&&!R.o&&(R.o=1,N(H.x,H.z,1.15))}}d(a,rA);let TA=0;PA.forEach((R,RA)=>{R.v.y-=9.8*_,R.p.addScaledVector(R.v,_);let zA=R.p.y>0?R.r:0;TA+=zA,Q.makeScale(zA,zA*(1+Math.abs(R.v.y)*.12),zA).setPosition(R.p),Z.setMatrixAt(RA,Q)}),Z.visible=TA>0,Z.instanceMatrix.needsUpdate=!0,b=0},lod:v=>{for(let _ of P)if(_.on&&!_.gone){_.m.visible=!v||_.dc<60;let iA=v?2:_.lo;_.m.geometry=_.G3[iA],_.m.material.uniforms.tex.value=iA<2?1:0}a.visible=!v&&a.count>0,m.visible=!v&&m.count>0,BA.visible=!v&&BA.count>0},A:P,FL:c,st:IA,sch:k,leap:O}};var IH="varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",dg=(w,A)=>new S.ShaderMaterial({uniforms:w,vertexShader:IH,fragmentShader:A,depthTest:!1,depthWrite:!1}),rH=w=>{let A=new S.WebGLRenderTarget(512,512,{type:S.HalfFloatType,depthBuffer:!1,wrapS:S.RepeatWrapping,wrapT:S.RepeatWrapping,generateMipmaps:!0,minFilter:S.LinearMipmapLinearFilter,anisotropy:8});return tQ(w,dg({},`varying vec2 v;float h(vec2 p,float n){p=mod(p,n);vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}float n(vec2 p,float m){vec2 i=floor(p),f=fract(p);f=f*f*f*(f*(f*6.-15.)+10.);return mix(mix(h(i,m),h(i+vec2(1,0),m),f.x),mix(h(i+vec2(0,1),m),h(i+1.,m),f.x),f.y);}
 float H(vec2 u){float s=0.,a=.5,m=5.;for(int i=0;i<5;i++){float k=n(u*m+float(i)*3.7,m);s+=a*(1.-abs(k*2.-1.));a*=.5;m*=2.;}return s;}
 float W(vec2 u,float m){vec2 p=u*m,i=floor(p),f=fract(p);float d=1.;for(int x=-1;x<2;x++)for(int y=-1;y<2;y++){vec2 g=vec2(x,y);d=min(d,length(g+vec2(h(i+g,m),h(i+g+7.,m))-f));}return d;}
 void main(){float e=1./512.;gl_FragColor=vec4(H(v-vec2(e,0.))-H(v+vec2(e,0.)),H(v-vec2(0.,e))-H(v+vec2(0.,e)),H(v),W(v,14.)*.55+W(v+.3,31.)*.45);gl_FragColor.rg*=26.;}`),A),A.texture},FH=(w,A,B)=>{let P=new S.WebGLRenderTarget(1024,1024,{type:S.HalfFloatType}),Q=[],D=[],g=[],E=[-46,-43,-41,-39,-37,-34,-31,-28,-24,-21,-19,-17,-15,-13,-11,-9,-7.5,-6.5,-5.7,-5,-4.3,-3.6,-3,-2.4,-1.8,-1,0,1,1.8,2.4,3,3.6,4.3,5,5.7,6.5,7.5,9,11],e=1e3;for(let s=0;s<=e;s++){let n=s/e*WA;for(let i of E){let I=AB(n,i),h=(1+1.5*XB(n))*(1-.86*GB(n));Q.push(I.x/A,I.z/A,0),D.push(I.tx*h,I.tz*h,Math.abs(i)-eB(n,i<0?-1:1),B(I.x,I.z,n,i))}}for(let s=0;s<e;s++)for(let n=0;n<E.length-1;n++){let i=s*E.length+n,I=i+E.length;g.push(i,I,i+1,i+1,I,I+1)}let C=new S.BufferGeometry;C.setAttribute("position",new S.Float32BufferAttribute(Q,3)),C.setAttribute("e",new S.Float32BufferAttribute(D,4)),C.setIndex(g);let t=new S.Mesh(C,new S.ShaderMaterial({side:S.DoubleSide,vertexShader:"attribute vec4 e;varying vec4 k;void main(){k=e;gl_Position=vec4(position,1.);}",fragmentShader:"varying vec4 k;void main(){gl_FragColor=k;}"}));t.frustumCulled=!1;let o=new S.Scene;return o.add(t),w.setRenderTarget(P),w.setClearColor(0,0),w.clear(),w.render(o,new S.Camera),P.texture},yo=class{constructor(A,B,P){this.R=A;let Q=S.HalfFloatType,D=e=>new S.WebGLRenderTarget(4,4,{type:Q,depthBuffer:!1,...e});this.main=D({depthBuffer:!0,samples:4,depthTexture:new S.DepthTexture(4,4,S.UnsignedIntType)}),this.refl=D({depthBuffer:!0,generateMipmaps:!0,minFilter:S.LinearMipmapLinearFilter}),this.comp=D({generateMipmaps:!0,minFilter:S.LinearMipmapLinearFilter}),this.ao=D(),this.ao2=D(),this.ray=D(),this.ray2=D();let g=this.u=zg({tC:this.main.texture,tD:this.main.depthTexture,tR:this.refl.texture,tM:this.comp.texture,tA:this.ao.texture,tG:this.ray.texture,tW:rH(A),tF:FH(A,B,P),tSky:CB.tSky,px:new S.Vector2,ipv:new S.Matrix4,pvO:new S.Matrix4,pv:new S.Matrix4,ip:new S.Matrix4,nf:new S.Vector2,dir:new S.Vector2,bs:new S.Vector4,blur:1,aoOn:1,ex:1,fl:0,fr:0,hurt:0}),E=LQ+`varying vec2 v;uniform sampler2D tC,tD,tR,tM,tA,tG,tW,tF;uniform vec2 px,nf,dir;uniform mat4 ipv,pvO,pv,ip;uniform vec4 bs;uniform float blur,aoOn,ex,fl,fr,hurt;
 float ld(vec2 u){float z=texture(tD,u).x*2.-1.;return 2.*nf.x*nf.y/(nf.y+nf.x-z*(nf.y-nf.x));}vec3 wp(vec2 u,float d){vec4 q=ipv*vec4(vec3(u,d)*2.-1.,1.);return q.xyz/q.w;}float ign(vec2 p){return fract(52.98*fract(dot(p,vec2(.0671,.00584))));}`;this.mAO=dg(g,E+"vec3 vp(vec2 u){vec4 q=ip*vec4(vec3(u,texture(tD,u).x)*2.-1.,1.);return q.xyz/q.w;}void main(){vec3 p=vp(v);if(-p.z>70.){gl_FragColor=vec4(1.);return;}vec2 e=px;vec3 r=vp(v+vec2(e.x,0.))-p,l=p-vp(v-vec2(e.x,0.)),q=vp(v+vec2(0.,e.y))-p,b=p-vp(v-vec2(0.,e.y));vec3 n=normalize(cross(abs(r.z)<abs(l.z)?r:l,abs(q.z)<abs(b.z)?q:b));float o=0.,a=ign(gl_FragCoord.xy)*6.283,R=.55;float sc=clamp(R/-p.z*.8,px.y*3.,.16);for(int i=0;i<12;i++){float k=(float(i)+.5)/12.,g=a+float(i)*2.4;vec2 d=vec2(cos(g)*px.x/px.y,sin(g))*sc*sqrt(k);vec3 w=vp(v+d)-p;float L=length(w);o+=max(0.,dot(w/L,n)-.12)*smoothstep(R*2.2,R*.4,L);}gl_FragColor=vec4(pow(max(0.,1.-o/12.*1.9),1.35));}"),this.mB=dg(g,E+"uniform sampler2D tI;void main(){float z=ld(v);vec4 s=vec4(0.);float w=0.;for(int i=-3;i<=3;i++){vec2 q=v+dir*px*2.*float(i);float k=exp(-abs(ld(q)-z)*(5./(1.+z*.12)))*exp(-float(i*i)*.12);s+=texture(tI,q)*k;w+=k;}gl_FragColor=s/w;}"),this.mB.uniforms={...g,tI:{value:null}},this.mG=dg(g,E+"void main(){vec3 P=wp(v,texture(tD,v).x),d=P-cam;float L=length(d);d/=L;if(d.y<0.)L=min(L,-cam.y/d.y);L=min(L,58.);float s=0.,j=ign(gl_FragCoord.xy+fract(t*7.)*61.),st=L/26.,m=0.;for(int i=0;i<26;i++){float k=(float(i)+j)*st;vec3 q=cam+d*k;float h=exp(-max(q.y-1.,0.)*.12)*(.55+.9*vn(q.xz*.13+vec2(t*.12,q.y*.2)))*smoothstep(0.,5.,k);s+=shade1(q)*h;m+=h;}float c=dot(d,sunD),g=.55,ph=(1.-g*g)/pow(1.+g*g-2.*g*c,1.5);gl_FragColor=vec4(vec3(1.,.88,.60)*s*st*.0046*(ph*.62+.38),1.);}"),this.mW=dg(g,E+oi+`
 vec4 wav(vec2 p,vec2 f,float sc,float sp){float a=fract(t*.33),b=fract(t*.33+.5);vec4 x=texture(tW,(p-f*sp*(a-.5)*3.)*sc),y=texture(tW,(p-f*sp*(b-.5)*3.)*sc+.37);return mix(x,y,abs(a*2.-1.));}
 void main(){float dz=texture(tD,v).x;vec3 P=wp(v,dz),d=P-cam;float L=length(d);d/=L;vec3 c=textureLod(tC,v,0.).rgb;float ao=mix(1.,texture(tA,v).x,aoOn);
 float tw=d.y<-1e-4?-cam.y/d.y:1e9;if(tw<L&&tw<400.){vec3 Q=cam+d*tw;vec4 F=texture(tF,Q.xz*topS+.5);float fm=length(F.xy);fm=fm<.05?1.:fm;float calm=smoothstep(.75,.2,fm);vec2 f=normalize(F.xy+1e-4)*fm;float e=-F.z;
  float rap=smoothstep(.60,.78,vn(Q.xz*.07+3.))*.9*(1.-calm);rap=max(rap,min(F.w,1.15));vec4 w1=wav(Q.xz,f,.13,1.3),w2=wav(Q.xz+5.,f,.37,1.6),w3=wav(Q.zx,f.yx,.9,1.1);
  float gust=smoothstep(.45,.8,vn(Q.xz*.055+t*.06));float am=(.055+.10*rap)*mix(1.,.10+.30*gust,calm);vec2 sl=(w1.xy*1.1+w2.xy*.8+w3.yx*.35*exp(-tw*.06))*am;
  /* wing wash under a low-flying bird */
  float bd=distance(Q.xz,bird.xz),lo=smoothstep(2.6,.5,bird.y);sl+=normalize(Q.xz-bird.xz+1e-3)*sin(bd*11.-t*16.)*.16*exp(-bd*1.5)*lo;
  vec3 N=normalize(vec3(sl.x,1.,sl.y));vec3 V=-d;
  vec2 o=(pv*vec4(N.x,0.,N.z,0.)).xy*.5/max(tw,1.)*min(1.,(L-tw)*.8);vec2 rv=clamp(v+o*.9,px,1.-px);vec3 B=wp(rv,texture(tD,rv).x);if(B.y>0.){rv=v;B=P;}
  vec3 bed=textureLod(tC,rv,0.).rgb*mix(1.,mix(1.,texture(tA,rv).x,aoOn),.6);float th=max(0.,distance(B,cam)-tw),dep=max(0.,-B.y);float s=sunSh(Q,gl_FragCoord.xy),sv=skyVis(Q+vec3(0.,.3,0.));
  float path=th*.75+dep*1.1;vec3 T=exp(-path*vec3(.62,.115,.13));vec3 sc=vec3(.012,.215,.215)*(skyC*sv*.75+sunC*(.045+.16*s));vec3 wa=bed*T+sc*(1.-exp(-path*.62));
  vec2 ro=(pv*vec4(N.x,0.,N.z,0.)).xy*vec2(.5,.9)/max(tw,1.4)*2.2;vec3 R=reflect(d,N);R.y=abs(R.y);vec3 re=textureLod(tR,clamp(v+ro,px*2.,1.-px*2.),min(2.5,(.4+tw*.02)*(1.-calm*.75)+rap*2.)).rgb;
  float nv=max(dot(N,V),0.),fr_=.025+.975*pow(1.-nv,5.);fr_=mix(fr_,min(1.,fr_*1.15+.035),.8);
  c=mix(wa,re,fr_);
  vec3 N2=normalize(vec3(sl.x*1.7,1.,sl.y*1.7));c+=sunC*s*ggx(N2,V,.09)*.05;
  float edge=smoothstep(.34,.02,dep+(w2.b-.5)*.18)*.55*(1.-calm*.8),fo=max(edge,rap*smoothstep(.52,.80,w1.b+w2.b*.35-.1));float bu=smoothstep(.62,.20,mix(w2.a,w3.a,.5)+(1.-fo)*.62);c=mix(c,vec3(.80,.88,.90)*(sunC*s*.17+skyC*sv*.55),bu*.85);
  c=fog(c,Q);
 }else{c*=mix(1.,ao,.72*exp(-L*.02));}
 gl_FragColor=vec4(min(c,vec3(40.)),1.);}`),this.mF=dg(g,E+`
 vec3 gl(float l){vec2 o=px*exp2(l);return(textureLod(tM,v+o,l).rgb+textureLod(tM,v-o,l).rgb+textureLod(tM,v+vec2(o.x,-o.y),l).rgb+textureLod(tM,v+vec2(-o.x,o.y),l).rgb)*.25;}
 float me(vec2 u){vec2 q=(u-bs.xy)*vec2(px.y/px.x,1.);return smoothstep(bs.z*1.0,bs.z*1.35,length(q*vec2(.62,1.)));}
 vec3 aces(vec3 x){x=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777)*x;x=(x*(x+.0245786)-.000090537)/(x*(.983729*x+.432951)+.238081);return mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*x;}
 void main(){float dz=texture(tD,v).x;vec3 P=wp(v,dz);vec3 r=P-cam;float l=length(r);if(r.y<0.&&cam.y+r.y<0.)P=cam+r*(-cam.y/r.y);
  vec4 q=pvO*vec4(P,1.);vec2 ve=(v-(q.xy/q.w*.5+.5))*blur*.62;float vl=length(ve*vec2(px.y/px.x,1.));ve*=min(1.,.075/max(vl,1e-5));float mk=me(v);ve*=mk;
  vec3 c=textureLod(tM,v,0.).rgb;if(vl*mk>.0012){float j=ign(gl_FragCoord.xy),w=1.;for(int i=0;i<11;i++){vec2 s=v+ve*((float(i)+j)/11.-.5);float k=me(s);c+=min(textureLod(tM,s,0.).rgb,vec3(9.))*k;w+=k;}c/=w;}
  else{vec3 b=(textureLod(tM,v+vec2(px.x,0.),0.).rgb+textureLod(tM,v-vec2(px.x,0.),0.).rgb+textureLod(tM,v+vec2(0.,px.y),0.).rgb+textureLod(tM,v-vec2(0.,px.y),0.).rgb)*.25;c=mix(mix(c,b,.45),c,me(v));c=max(c+(c-b)*.35*me(v)*step(max(c.g,b.g),4.),0.);}
  c+=texture(tG,v).rgb;vec3 bl=gl(2.)*.3+gl(3.5)*.3+gl(5.)*.25+gl(6.5)*.15;c=mix(c,bl,.085);
  c*=ex;c=aces(c*1.12);c=clamp(c,0.,1.);float y=dot(c,vec3(.25,.65,.1));c=mix(vec3(y),c,1.13);c=pow(max(c,0.),vec3(.97));vec2 k=v-.5;c*=1.-dot(k,k)*.34;c=mix(c,vec3(1.),fl);c=mix(c,vec3(y)*vec3(1.05,.95,.9),hurt*.6);
  c=mix(c*12.92,1.055*pow(max(c,vec3(1e-5)),vec3(1./2.4))-.055,step(.0031308,c));c+=(ign(gl_FragCoord.xy+fract(t)*97.)-.5)*.012;gl_FragColor=vec4(c,1.);}`),this.mc=new S.PerspectiveCamera,this.mc.matrixAutoUpdate=!1,this.mc.matrixWorldAutoUpdate=!1,this.Y=new S.Matrix4().makeScale(1,-1,1),this.first=1}size(A,B){this.main.setSize(A,B),this.comp.setSize(A,B);let P=Math.max(2,A>>1),Q=Math.max(2,B>>1);this.refl.setSize(P,Q);for(let D of["ao","ao2"])this[D].setSize(P,Q);this.ray.setSize(Math.max(2,A/3|0),Math.max(2,B/3|0)),this.ray2.setSize(Math.max(2,A/3|0),Math.max(2,B/3|0)),this.u.px.value.set(1/A,1/B)}render(A,B,P){let{R:Q,u:D}=this;B.updateMatrixWorld(),CB.cam.value.setFromMatrixPosition(B.matrixWorld);let g=this.mc;if(g.projectionMatrix.copy(B.projectionMatrix),g.projectionMatrixInverse.copy(B.projectionMatrixInverse),g.matrixWorld.multiplyMatrices(this.Y,B.matrixWorld),g.matrixWorldInverse.multiplyMatrices(B.matrixWorldInverse,this.Y),this.reflOn!==0){P(1);let e=CB.cam.value.y;CB.cam.value.y=-e,CB.clipY.value=.015,CB.soft.value=0,Q.setRenderTarget(this.refl),Q.clear(),Q.render(A,g),CB.cam.value.y=e}P(0),CB.clipY.value=-99,CB.soft.value=1,Q.setRenderTarget(this.main),Q.clear(),Q.render(A,B),D.ip.value.copy(B.projectionMatrixInverse),D.pv.value.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),D.ipv.value.copy(D.pv.value).invert(),this.first&&(D.pvO.value.copy(D.pv.value),this.first=0),D.nf.value.set(B.near,B.far);let E=(e,C)=>{this.mB.uniforms.tI.value=e.texture,D.dir.value.set(1,0),tQ(Q,this.mB,C),this.mB.uniforms.tI.value=C.texture,D.dir.value.set(0,1),tQ(Q,this.mB,e)};D.aoOn.value&&(tQ(Q,this.mAO,this.ao),E(this.ao,this.ao2)),tQ(Q,this.mG,this.ray),E(this.ray,this.ray2),tQ(Q,this.mW,this.comp),this.mist&&(CB.tD=D.tD,Q.setRenderTarget(this.comp),Q.render(this.mist,B)),tQ(Q,this.mF,this.out||null),D.pvO.value.copy(D.pv.value)}};for(let w of["best","sound","music","start"]){let A=localStorage["wingbeat-"+w];A!=null&&localStorage["flappy-bird-"+w]==null&&(localStorage["flappy-bird-"+w]=A)}var Wo=class{constructor(){this.s=localStorage["flappy-bird-sound"]!=="off",this.m=localStorage["flappy-bird-music"]!=="off"}start(){if(this.c){this.c.resume();return}let A=this.c=new(window.AudioContext||window.webkitAudioContext),B=A.createDynamicsCompressor();B.connect(A.destination),this.S=A.createGain(),this.M=A.createGain(),this.S.connect(B),this.M.connect(B),this.S.gain.value=this.s?.9:0,this.M.gain.value=this.m?.5:0;let P=this.nb=A.createBuffer(1,A.sampleRate*3,A.sampleRate),Q=P.getChannelData(0),D=0;for(let t=0;t<Q.length;t++){let o=Math.random()*2-1;D=D*.97+o*.03,Q[t]=o*.35+D*2}let g=A.createBuffer(2,A.sampleRate*2.2,A.sampleRate);for(let t=0;t<2;t++){let o=g.getChannelData(t);for(let s=0;s<o.length;s++)o[s]=(Math.random()*2-1)*Math.pow(1-s/o.length,3.2)}let E=this.rv=A.createConvolver();E.buffer=g;let e=A.createGain();e.gain.value=.32,E.connect(e).connect(this.S),this.rm=A.createConvolver(),this.rm.buffer=g,this.rm.connect(this.M);let C=(t,o,s,n="bandpass")=>{let i=A.createBufferSource();i.buffer=P,i.loop=!0;let I=A.createBiquadFilter();I.type=n,I.frequency.value=t,I.Q.value=o;let h=A.createGain();return h.gain.value=s,i.connect(I).connect(h).connect(this.S),i.start(0,Math.random()*3),{F:I,G:h}};this.river=C(620,.5,.1),this.riv2=C(2300,.7,.022),this.air=C(480,.6,0),this.fa=C(240,.35,0,"lowpass"),this.fb=C(1250,.4,0),this.rs=e,this.cic=C(5600,7,0),this.ci2=C(3900,11,0),this.nx=A.currentTime+.5,this.nb2=0,this.step=0}set(A,B){this[A]=B,localStorage[A=="s"?"flappy-bird-sound":"flappy-bird-music"]=B?"on":"off",this.c&&this[A=="s"?"S":"M"].gain.setTargetAtTime(B?A=="s"?.9:.5:0,this.c.currentTime,.05)}tone(A,B,P,Q,D="sine",g=0,E){let e=this.c,C=e.currentTime+g,t=e.createOscillator(),o=e.createGain();t.type=D,t.frequency.setValueAtTime(A,C),t.frequency.exponentialRampToValueAtTime(B,C+P),o.gain.setValueAtTime(0,C),o.gain.linearRampToValueAtTime(Q,C+.006),o.gain.exponentialRampToValueAtTime(1e-4,C+P),t.connect(o),o.connect(E||this.S),E||o.connect(this.rv),t.start(C),t.stop(C+P+.05)}noise(A,B,P,Q,D=.8,g=0){let E=this.c,e=E.currentTime+g,C=E.createBufferSource();C.buffer=this.nb;let t=E.createBiquadFilter(),o=E.createGain();t.type="bandpass",t.Q.value=D,t.frequency.setValueAtTime(A,e),t.frequency.exponentialRampToValueAtTime(B,e+P),o.gain.setValueAtTime(0,e),o.gain.linearRampToValueAtTime(Q,e+P*.18),o.gain.exponentialRampToValueAtTime(1e-4,e+P),C.connect(t).connect(o).connect(this.S),C.start(e,Math.random()*2),C.stop(e+P+.05)}flap(){if(!this.c)return;let A=.92+Math.random()*.16;this.noise(420*A,1150*A,.15,.75,.9),this.noise(1500*A,480*A,.17,.28,.8,.08),this.tone(170*A,70,.1,.16)}point(A){if(!this.c)return;let B=[0,2,4,7,9][A%5],P=1046.5*Math.pow(2,B/12);this.tone(P,P,.16,.17,"triangle"),this.tone(P*1.5,P*1.5,.42,.19,"triangle",.075),this.tone(P*3,P*3,.3,.035,"sine",.075)}hit(){if(this.c){this.tone(150,42,.32,.75),this.noise(900,180,.22,.9,.6);for(let A of[410,663,1012])this.tone(A,A*.985,1.1,.085)}}splash(){if(this.c){this.noise(500,1900,.5,1,.5),this.noise(2800,900,.85,.45,.6,.05);for(let A=0;A<7;A++)this.tone(500+Math.random()*700,1100+Math.random()*900,.07,.05,"sine",.2+A*.07)}}chirp(){let A=Math.random(),B=.018+.03*Math.random(),P=2300+A*2300,Q=1+Math.random()*5|0;for(let D=0;D<Q;D++)this.tone(P*(1+.12*Math.sin(D*2)),P*(A<.5?1.25:.78),.07+.05*A,B,"sine",D*(.1+.05*A),this.rv)}tick(A,B,P,Q=0,D=0,g=0,E=0,e=0){if(!this.c||this.c.state!=="running")return;let C=this.c,t=C.currentTime;if(this.air.G.gain.setTargetAtTime(P?.035+Math.min(.1,Math.abs(B)*.011):.012,t,.12),this.air.F.frequency.setTargetAtTime(420+Math.abs(B)*60,t,.12),this.fa.G.gain.setTargetAtTime(Q*.34+g*.17,t,.25),this.fb.G.gain.setTargetAtTime(Q*Q*.2+g*.13,t,.25),this.river.G.gain.setTargetAtTime(.1+g*.1-E*.075,t,.4),this.riv2.G.gain.setTargetAtTime(.022+g*.03-E*.014,t,.4),this.rs.gain.setTargetAtTime(.32+D*.45+e*.2,t,.4),this.cic.G.gain.setTargetAtTime(e*(.05+.03*Math.sin(A*1.1)),t,.2),this.ci2.G.gain.setTargetAtTime(e*.05*(Math.sin(A*23)>.1?1:.2),t,.02),t>this.nb2&&(this.nb2=t+.5+Math.random()*2.2,this.chirp(),Math.random()<e*.4)){let o=300+Math.random()*240;for(let s=0;s<4;s++)this.tone(o*(1+s*.09),o*(1.35+s*.1),.16,.05,"sine",s*.21,this.rv)}const chillNote=(freq,dur,vol,delay,atk,dest)=>{let st=t+delay,osc=C.createOscillator(),g=C.createGain();osc.type="sine";osc.frequency.setValueAtTime(freq,st);g.gain.setValueAtTime(1e-4,st);g.gain.linearRampToValueAtTime(vol,st+atk);g.gain.exponentialRampToValueAtTime(1e-4,st+dur);osc.connect(g);g.connect(dest);osc.start(st);osc.stop(st+dur+.08)};for(;this.nx<t+.4;){let o=this.step++,s=.62,n=(o>>3)%8,i=[[5,9,12,16,19],[4,7,11,14,19],[2,5,9,12,16],[0,4,7,11,14],[5,9,12,16,19],[9,12,16,19,23],[2,5,9,12,16],[7,12,14,17,21]][n],beat=o&7,I=[0,2,4,3,1,4,2,3][beat],h=196*Math.pow(2,i[I]/12),c=this.nx-t;if(beat===0){for(let r of i.slice(0,4))chillNote(98*Math.pow(2,r/12),4.8,.032,c,.45,this.rm)}if(beat===0||beat===2||beat===5||(beat===6&&(n&1))){chillNote(h,2.2,.055,c,.06,this.M);chillNote(h,2.6,.045,c,.08,this.rm);chillNote(h*2,1.4,.012,c,.1,this.rm)}this.nx+=s}}};var TI="./assets/extracted/textures/tex_28.webp";var UI="./assets/extracted/textures/tex_29.webp";var lI="./assets/extracted/textures/tex_30.webp";var jI="./assets/extracted/textures/tex_31.webp";var RI="./assets/extracted/textures/tex_32.webp";var uI="./assets/extracted/textures/tex_33.webp";var xI="./assets/extracted/textures/tex_34.webp";var zI="./assets/extracted/textures/tex_35.webp";var kI="./assets/extracted/textures/tex_36.webp";var dI="./assets/extracted/textures/tex_37.webp";var pI="./assets/extracted/textures/tex_38.webp";var vI="./assets/extracted/textures/tex_39.webp";var yB=w=>document.querySelector(w),sD=S.Vector3,WQ=(w,A)=>(yB("#bar i").style.width=w+"%",A&&(yB("#lt").textContent=A),new Promise(B=>setTimeout(B,20))),wP=new S.WebGLRenderer({canvas:yB("#c"),antialias:!1,powerPreference:"high-performance"});wP.autoClear=!1;wP.toneMapping=S.NoToneMapping;wP.outputColorSpace=S.LinearSRGBColorSpace;var kB=new S.Scene,vB=new S.PerspectiveCamera(62,1,.12,2600);kB.matrixWorldAutoUpdate=!0;var HQ=172,YI=w=>kB.children.filter(A=>w.includes(A.name));(async()=>{await WQ(6),await Ph({leaf:TI,leafn:UI,rock:lI,rockn:jI,bark:RI,barkn:uI,peb:xI,pebn:zI,moss:kI,mossn:dI,jlf:pI,jlfn:vI,...MI}),await WQ(18),CB.topS.value=.5/HQ,Ih(wP),await WQ(26,"Digging the river"),ih(kB),ch(kB,Eh),hh(kB,cw),await WQ(44,"Growing the forest");let w=Mh(kB);th(kB),Fh(kB),await WQ(66,"Letting the sun in");let A=()=>{for(let K of w.lods)K.q&&(K.o.visible=!1,K.q.visible=!0)},B=10,P=[];for(let K=0;K<B;K++){let sA=AB(K/B*WA,0),cA=new S.WebGLCubeRenderTarget(128,{type:S.HalfFloatType,generateMipmaps:!0,minFilter:S.LinearMipmapLinearFilter});P.push({p:new sD(sA.x,3.2,sA.z),rt:cA,tex:cA.texture})}let Q=wh(kB,Math.random()*1e6|0,P),D=YI(["pipe"]),g=(K,sA)=>{for(let cA of kB.children)if(cA.isMesh)if(K){if(sA.includes(cA.name)||cA.userData.low){cA.visible=!1;continue}cA.userData.m=cA.material,cA.material=cA.material.userData.depth||cA.material}else cA.visible=!0,cA.userData.m&&(cA.material=cA.userData.m)};CB.soft.value=0;let E=Math.min(8192,wP.capabilities.maxTextureSize),e=new S.WebGLRenderTarget(E,E,{format:S.RedFormat,type:S.UnsignedByteType,minFilter:S.NearestFilter,magFilter:S.NearestFilter});e.depthTexture=new S.DepthTexture(E,E,S.UnsignedShortType),e.depthTexture.compareFunction=S.LessEqualCompare,e.depthTexture.minFilter=e.depthTexture.magFilter=S.LinearFilter,CB.shPx.value=1/E;let C=new S.OrthographicCamera(-HQ+6,HQ-6,HQ*.8,-HQ*.8,1,420);C.position.copy(ei).multiplyScalar(210),C.up.set(0,1,0),C.lookAt(0,4,0),C.updateMatrixWorld(),CB.shM.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(C.projectionMatrix).multiply(C.matrixWorldInverse);let t=new S.DepthTexture(1,1);t.compareFunction=S.LessEqualCompare,CB.tSh.value=t;let o=new S.WebGLRenderTarget(1024,1024,{type:S.HalfFloatType,generateMipmaps:!0,minFilter:S.LinearMipmapLinearFilter});g(1,["sky","far","bird","cover"]);let s=new S.OrthographicCamera(-HQ,HQ,HQ,-HQ,1,200);s.position.set(0,100,0),s.up.set(0,0,-1),s.lookAt(0,0,0);let n=new S.DataTexture(new Float32Array([0,0,0,1]),1,1,S.RGBAFormat,S.FloatType);n.needsUpdate=!0,CB.tTop.value=n;for(let K of D)K.visible=!1;wP.setRenderTarget(o),wP.setClearColor(0,1),wP.clear(),wP.render(kB,s);for(let K of D)K.visible=!0;g(0),g(1,["sky","far","bird"]),wP.setRenderTarget(e),wP.clear(),wP.render(kB,C),g(0);let i=new S.WebGLRenderTarget(1024,1024,{type:S.HalfFloatType,generateMipmaps:!0,minFilter:S.LinearMipmapLinearFilter,depthBuffer:!1});tQ(wP,new S.ShaderMaterial({uniforms:{a:{value:o.texture}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"varying vec2 v;uniform sampler2D a;void main(){gl_FragColor=vec4(texture2D(a,vec2(v.x,1.-v.y)).rg,0.,1.);}",depthTest:!1}),i),CB.tSh.value=e.depthTexture,CB.tTop.value=i.texture,await WQ(82,"Polishing the pipes");for(let K of D)K.visible=!1;A();for(let K of P){let sA=new S.CubeCamera(.3,2600,K.rt);sA.position.copy(K.p),CB.cam.value.copy(K.p),sA.update(wP,kB)}for(let K of D)K.visible=!0;CB.soft.value=1,await WQ(92,"Waking the bird");let I=fh();kB.add(I.root);let h=lh(kB,w.near);await WQ(95,"Calling the animals");let c=HI(kB),r=new yo(wP,HQ,eh),F=Dh(kB),M=(oh(r,gh()),new Wo),j=YI(["rock"]).filter(K=>!K.userData.low),U=I.root.children[0].geometry,d=K=>{let sA=vB.position;F.visible=!K&&XB(l.s)+XB(l.s+45)+XB(l.s-20)+XB(l.s+75)>0;for(let cA of w.lods){let L=Math.hypot(cA.c.x-sA.x,cA.c.z-sA.z)-cA.r*.55,fA=cA.q&&(K||L>28);cA.o.visible=!fA&&L<cA.far&&!(K&&cA.far<100),cA.q&&(cA.q.visible=!!fA&&L<cA.far*(K?.6:1))}for(let cA of j){let L=Math.hypot(cA.boundingSphere.center.x-sA.x,cA.boundingSphere.center.z-sA.z)-cA.boundingSphere.radius*.6,fA=cA.userData.lo;fA?(cA.visible=!K&&L<20,fA.visible=!cA.visible&&L<(K?70:140)):cA.visible=!K&&L<34}U.instanceCount=K?10:26,c.lod(K),K?h.off():h.on(vB,-vB.matrixWorld.elements[8],-vB.matrixWorld.elements[10]),I.root.userData.down.visible=!K},p=Math.random,f=260,a=(()=>{let K=new S.PlaneGeometry(1,1),sA=new Float32Array(f*4);for(let jA=0;jA<f;jA++)sA.set([p(),p(),p(),jA<150?0:jA<215?1:2],jA*4);let cA=new S.InstancedBufferGeometry;cA.index=K.index,cA.attributes={...K.attributes},cA.setAttribute("o",new S.InstancedBufferAttribute(sA,4)),cA.instanceCount=f;let L={mid:{value:new sD}},fA=new S.Mesh(cA,fB({u:L,vs:"attribute vec4 o;varying vec4 vO;uniform vec3 mid;",vm:`vO=o;vec3 c=o.xyz*vec3(34.,9.,34.);c+=vec3(sin(t*.31+o.y*30.)*1.5+t*.35,-t*(o.w<.5?.05:o.w<1.5?.42:0.),cos(t*.27+o.x*30.)*1.5);c=mod(c-mid,vec3(34.,9.,34.))-vec3(17.,4.5,17.)+mid;float a=t*(1.+o.x*2.)+o.y*40.;float z=o.w<.5?.022:o.w<1.5?.075:.17;vec3 ax=vec3(cos(a),sin(a*.7)*.6,sin(a)),bx=normalize(vec3(sin(a*1.3),1.,cos(a)));
  if(o.w>1.5){float h=o.x*6.28+sin(t*.6+o.y*9.)*1.5;c.y+=sin(t*5.+o.z*40.)*.12;float f=abs(sin(t*13.+o.y*50.));ax=vec3(cos(h),0.,sin(h))*(.25+.75*f)+vec3(0.,sign(p.x)*(1.-f),0.);bx=vec3(-sin(h),.25,cos(h));}
  if(o.w<.5){ax=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]);bx=vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1]);}
  n=normalize(cross(ax,bx));W=vec4(c+(ax*p.x+bx*p.y)*z,1.);if(c.y<.05)W=vec4(0.,-99.,0.,1.);`,fs:"varying vec4 vO;",fm:`
  #ifndef DEPTH
  vec2 q=vU*2.-1.;float s=sunSh(P,vec2(0.));vec3 al;if(vO.w<.5){if(length(q)>.7)discard;al=vec3(1.,.95,.7)*(.5+s*1.4);col=al*(.3+s);}else{if(vO.w<1.5){if(length(q*vec2(1.,.72)+vec2(0.,.1))>.62-.2*q.y)discard;al=mix(vec3(1.,.62,.72),vec3(1.,.92,.9),vO.x);}else{float ax=abs(q.x);if(length(vec2(ax-.5,q.y*.9-.25))>.48&&length(vec2(ax-.42,q.y*.9+.42))>.36)discard;al=vO.x<.4?vec3(.08,.25,.95):vO.x<.7?vec3(1.,.42,.03):vec3(1.,.85,.2);al*=1.-.85*smoothstep(.36,.46,length(vec2(ax-.5,q.y*.9-.25)));}col=al*(sunC*s*.42+skyC*skyVis(P)*.6);}
  #endif`}));return fA.frustumCulled=!1,fA.name="bird",kB.add(fA),L})(),k=90,O={a:[],m:null};{let K=new S.SphereGeometry(1,8,6);O.m=new S.InstancedMesh(K,fB({fm:`
  #ifndef DEPTH
  float f=pow(1.-abs(dot(n,V)),2.);col=mix(vec3(.25,.55,.55),vec3(1.1,1.3,1.4),f)+sunC*ggx(n,V,.12)*.08;
  #endif`}),k),O.m.frustumCulled=!1,O.m.name="bird",O.m.visible=!1,kB.add(O.m)}let V=new S.Matrix4,Z=K=>{O.a=[];for(let sA=0;sA<k;sA++){let cA=p()*XA,L=p();O.a.push({p:K.clone().setY(.03),v:new sD(Math.cos(cA)*L*2.3,2+p()*4.2*(1.1-L*.6),Math.sin(cA)*L*2.3),r:.012+p()*p()*.05})}O.m.visible=!0},PA=21,T=6.5,N=9.6,G=.3,l={mode:"title",s:0,y:3,vy:0,n:0,score:0,best:+localStorage["flappy-bird-best"]||0,ph:9,t:0,dead:0,wing:.3,wv:0,cy:3,roll:0,start:0,next:0,bot:0,shake:0,t0:0,lat:0,sp:0,pit:0},m=Q.length,BA=K=>Q[(K%m+m)%m],X=()=>{yB("#title").classList.toggle("on",l.mode==="title"),yB("#over").classList.toggle("on",l.mode==="over"),yB("#score").classList.toggle("on",l.mode==="play"||l.mode==="ready"||l.mode==="fall"),yB("#hint").classList.toggle("on",l.mode==="ready"),window.dispatchEvent(new CustomEvent("hyper:state",{detail:{mode:l.mode,score:l.score,best:l.best}}))},nA=[["forest","Forest",0,0],["jungle","Jungle",.05,.098],["canyon","Canyon",.185,.262],["falls","Waterfall",.345,.446],["rapids","Rapids",.588,.665],["lake","Lake",.765,.845]],hA=Math.max(0,nA.findIndex(K=>K[0]===localStorage["flappy-bird-start"])),IA=nA.map((K,sA)=>{let cA=document.createElement("button");return cA.textContent=K[1],cA.onclick=()=>{W(sA),cA.blur()},yB("#places").append(cA),cA}),b=()=>IA.forEach((K,sA)=>K.setAttribute("aria-pressed",sA===hA)),W=K=>{hA=(K+nA.length)%nA.length,localStorage["flappy-bird-start"]=nA[hA][0],b(),DA()};b();let eA=()=>hA?[Math.round(nA[hA][2]*m)-1]:[...Array(m).keys()].filter(K=>K/m>.94&&K/m<.985),aA=()=>{let K=eA();l.start=K[p()*K.length|0];let sA=BA(l.start+1);l.next=l.start+1,l.s=l.next*WA/m-8.4,l.y=l.cy=BA(l.next).y,l.vy=0,l.score=0,l.lat=l.sp=0,l.roll=0,l.pit=0,yB("#score").textContent=0,l.mode="ready",O.m.visible=!1,r.first=1,X()},v=()=>{if(M.start(),l.mode==="title")return aA();if(l.mode==="over"){l.t-l.t0>.55&&aA();return}l.mode==="ready"&&(l.mode="play",X()),l.mode==="play"&&(l.vy=T,l.ph=0,M.flap())},_=K=>{l.mode="fall",l.t0=l.t,l.shake=1,K?(Z(I.root.position),M.splash(),l.t0-=.5):(M.hit(),l.vy=Math.max(l.vy,2.2),l.sp=-2.4),l.score>l.best&&!l.bot&&(l.best=l.score,localStorage["flappy-bird-best"]=l.best)},iA=K=>{if(l.ph+=K,l.mode==="ready"){l.s+=N*0*K,l.y=BA(l.next).y+Math.sin(l.t*2.6)*.16,l.cy=dA(l.cy,l.y,K*4),l.ph>.72&&(l.ph=0);return}if(l.mode==="play"){if(l.vy-=PA*K,l.y+=l.vy*K,l.s+=N*K,l.y>8.6&&(l.y=8.6,l.vy=Math.min(0,l.vy)),l.bot){let cA=BA(l.s-(l.next-1)*WA/m<1.45?l.next-1:l.next);l.y<cA.y-.52&&l.vy<1&&v()}let sA=WA/m;for(let cA of[l.next-1,l.next]){let L=Math.abs(l.s-cA*sA);if(L<tD.LIP+G){let fA=BA(cA),jA=l.y-fA.y,vA=tD.GAP/2,UA=Math.sqrt(Math.max(0,G*G-Math.max(0,L-tD.LIP)**2));if(Math.abs(jA)+UA>vA)return _(0)}}if(l.s>l.next*sA){l.score++,l.next++,yB("#score").textContent=l.score;let cA=yB("#score");cA.classList.remove("pop"),cA.offsetWidth,cA.classList.add("pop"),M.point(l.score),window.dispatchEvent(new CustomEvent("hyper:state",{detail:{mode:l.mode,score:l.score,best:l.best}}))}l.y<.24&&_(1)}else l.mode==="fall"&&(l.vy-=PA*K,l.y+=l.vy*K,l.s+=l.sp*K,l.sp*=Math.exp(-K*1.5),l.pit=Math.min(1.35,l.pit+K*3.4),l.roll+=K*2.6,l.y<.12&&l.vy<0&&(l.wet||(l.wet=1,Z(I.root.position),M.splash()),l.vy=0,l.y=-.12),l.t-l.t0>1.15&&(l.mode="over",l.t0=l.t,yB("#res").textContent=l.score===1?"1 point":l.score+" points",yB("#bst").textContent="Best: "+l.best,X()));l.mode==="play"&&(l.wet=0)},u=new sD,QA=new sD,J=new sD,$=new sD,wA=62,rA=K=>{let sA=l.s,cA=AB(sA,0),L=I.root;L.position.set(cA.x,l.y,cA.z);let fA=AB(sA+1.2);J.set(fA.x-cA.x,0,fA.z-cA.z).normalize();let jA=l.mode==="fall"||l.mode==="over"?l.pit:FB(-l.vy*.065,-.42,.75);l.pp=dA(l.pp||0,jA,1-Math.exp(-K*11));let vA=AB(sA-2),UA=AB(sA+4),MA=vA.tx*UA.tz-vA.tz*UA.tx;L.up.set(0,1,0),L.lookAt(QA.copy(L.position).add(J)),L.rotateX(l.pp),L.rotateZ(MA*1.3+(l.mode==="fall"||l.mode==="over"?l.roll:Math.sin(l.t*2.1)*.035));let OA=l.ph,VA=$A(0,.1,OA),DB=$A(.13,.4,OA),gB=l.mode==="play"?.3+.05*Math.sin(l.t*7):l.mode==="title"?-.34+.05*Math.sin(l.t*1.7):.22,OP=OA<.1?dA(.75,-.78,VA):dA(-.78,gB,DB);(l.mode==="fall"||l.mode==="over")&&(OP=.9+.3*Math.sin(l.t*17)*(l.mode==="fall"?1:0));let LP=l.wing;l.wing=dA(l.wing,OP,1-Math.exp(-K*34));let IC=(l.wing-LP)/Math.max(K,.001);l.wv=dA(l.wv,IC,1-Math.exp(-K*22)),I.pose(l.t,{a:l.wing,lag:FB(-l.wv*.055,-.62,.62),fold:FB(l.wv*.052,0,.62)+(l.mode==="fall"?.25:0),flx:FB(-l.wv*.045,-.8,.8)+.1,tail:FB(.45+l.vy*-.03,.15,.9),tp:FB(-l.vy*.03,-.2,.2)}),I.root.userData.blow.set(0,FB(-l.vy*.09,-.6,.6),-1.15),L.updateMatrixWorld(),CB.bird.value.copy(L.position),CB.wL.value.copy(I.tipW[0]).applyMatrix4(L.matrixWorld),CB.wR.value.copy(I.tipW[1]).applyMatrix4(L.matrixWorld),l.shake*=Math.exp(-K*6),l.cy=dA(l.cy,l.y,1-Math.exp(-K*(l.mode==="play"?5.2:3)));let ZP=innerWidth/innerHeight<.8;if(l.mode==="title"||y.view){let TB=y.view||[2.5+.25*Math.sin(l.t*.25),.24+.08*Math.sin(l.t*.21),.75+Math.sin(l.t*.17)*.4],nP=TB[2];QA.set(-J.z,0,J.x),$.copy(L.position).addScaledVector(J,Math.cos(nP)*TB[0]).addScaledVector(QA,Math.sin(nP)*TB[0]),$.y+=TB[1]*TB[0],$.y=Math.max(.35,$.y),u.copy(L.position),y.view||(u.y-=ZP?.35:.28),wA=TB[3]||44}else{let TB=ZP?4.1:3.25,nP=AB(sA-TB),lP=AB(sA+7),vg=(sA-TB)/(WA/m),Iw=Math.round(vg),rC=Math.abs(vg-Iw)*WA/m,mQ=Math.max(.75,dA(l.cy,l.y,.35)+.62);if(l.mode!=="ready"){let rw=BA(Iw).y;mQ=dA(FB(mQ,rw-.85,rw+.8),mQ,$A(1.2,5,rC))}$.set(nP.x,mQ,nP.z),u.set(lP.x,dA(mQ,l.cy,.62)-.1,lP.z);let mo=l.mode==="fall"||l.mode==="over"?1:0;if(l.dc=mo?dA(l.dc||0,1,1-Math.exp(-K*2.6)):0,l.dc>.001){let rw=l.dc,Yg=AB(sA-3.1,2.7,Math.max(1.5,l.y+1.1));$.lerp(QA.set(Yg.x,Yg.y,Yg.z),rw),u.lerp(QA.set(cA.x,Math.max(.35,l.y),cA.z),rw)}l.shake>.01&&($.x+=(p()-.5)*l.shake*.25,$.y+=(p()-.5)*l.shake*.25),wA=ZP?74:62}{let TB=VP(sA+6),nP=sC(sA+6),lP=GB(sA+6);CB.fogC.value.setRGB(.66-.16*TB+.05*nP,.86-.05*TB+.03*nP,.92-.3*TB+.02*nP),CB.fogD.value=.0052*(1+.55*TB+.18*nP-.12*lP)}y.cam&&($.set(...y.cam),u.set(...y.cam.slice(3)),wA=y.cam[6]||50),vB.position.copy($),vB.up.set(0,1,0),vB.fov=wA,vB.updateProjectionMatrix(),vB.lookAt(u),vB.updateMatrixWorld(),c.upd(l.t,K,l,vB),QA.copy(L.position).project(vB);let pg=vB.position.distanceTo(L.position);r.u.bs.value.set(QA.x*.5+.5,QA.y*.5+.5,.5*.62/(pg*Math.tan(vB.fov*Math.PI/360)),0),a.mid.value.copy(vB.position).addScaledVector(J,12),O.m.visible&&(O.a.forEach((TB,nP)=>{TB.v.y-=9.8*K,TB.p.addScaledVector(TB.v,K);let lP=TB.p.y>0?TB.r:0;V.makeScale(lP,lP*(1+Math.abs(TB.v.y)*.12),lP).setPosition(TB.p),O.m.setMatrixAt(nP,V)}),O.m.instanceMatrix.needsUpdate=!0),r.u.hurt.value=dA(r.u.hurt.value,l.mode==="over"?.55:0,1-Math.exp(-K*4)),r.u.blur.value=l.mode==="play"?FB(1/60/Math.max(K,1/240),.3,1.5):0},TA=(innerWidth<768||(matchMedia&&matchMedia("(pointer:coarse)").matches))?78e4:142e4,R=0,RA=1,zA=0,x=0,H=()=>{let K=innerWidth,sA=innerHeight,cA=Math.min(devicePixelRatio||1,Math.sqrt(TA/(K*sA)))*RA;zA=Math.max(2,Math.round(K*cA)),x=Math.max(2,Math.round(sA*cA)),wP.setSize(zA,x,!1),r.size(zA,x),vB.aspect=K/sA,r.first=1};addEventListener("resize",()=>R=1);let y={view:null,hold:0};window.__wb={S:l,G:CB,R:wP,scene:kB,cam:vB,film:r,fi:w,dbg:y,zoo:c,lv3:h,step:iA,place:rA,ready:aA,flap:v,pipes:Q,sfx:M,size:H,LEN:WA,at:AB,get q(){return[RA,zA,x]},setq:K=>{RA=K,H()},draw(K=1/60){rA(K),r.render(kB,vB,d)}};let DA=()=>{l.mode="title",l.s=y.ts??Math.round(nA[hA][3]*m)*WA/m+5.5,r.first=1,l.roll=l.pit=0,O.m.visible=!1,l.y=l.cy=2.6,l.vy=0,l.ph=9,X()};__wb.title=DA;let gA=0,EA=0,kA=16,CA=0,lA=0,pA=1,FA=1e9,xA=K=>{requestAnimationFrame(xA);let sA=(K-gA)/1e3;if(gA=K,y.hold)return;let cA=Math.min(.05,sA);for(l.t+=cA,CB.t.value=l.t,EA+=cA,l.mode==="title"&&l.ph>1.5&&(l.ph=0);EA>=1/120;)iA(1/120),EA-=1/120;R&&l.mode!=="play"&&(R=0,H()),rA(cA),r.render(kB,vB,d),M.tick(l.t,l.vy,l.mode==="play",Ch(vB.position.x,vB.position.z),iw(l.s),XB(l.s),GB(l.s),VP(l.s)),sA<.2&&(kA=dA(kA,sA*1e3,.05),kA>19.5?(lA=0,++CA>70&&RA>.55&&(FA<900&&(pA=Math.max(.55,RA*.88)),RA=Math.max(.55,RA*.88),R=1,CA=0,kA=16.7)):(CA=0,kA<17.4&&RA<pA-.01?++lA>720&&(RA=Math.min(pA,RA/.88),R=1,lA=0,FA=0):lA=0),FA++)},NA=()=>{yB("#mu").textContent=M.m?"Music on":"Music off",yB("#so").textContent=M.s?"Sound on":"Sound off"};NA(),yB("#mu").onclick=K=>{M.set("m",!M.m),M.start(),NA(),K.target.blur()},yB("#so").onclick=K=>{M.set("s",!M.s),M.start(),NA(),K.target.blur()},addEventListener("keydown",K=>{if(K.target?.tagName==="INPUT"||K.target?.closest?.(".lb-modal-open"))return;if(!K.repeat){if(l.mode==="title"&&(K.code==="ArrowLeft"||K.code==="ArrowRight")){W(hA+(K.code==="ArrowRight"?1:-1));return}if(["Space","ArrowUp","Enter"].includes(K.code)){if(K.code!=="ArrowUp"&&K.target.closest?.("#au,#places,#place,.lb-ui"))return;K.preventDefault(),v()}}}),addEventListener("pointerdown",K=>{K.target.closest("#au,#places,#place,.lb-ui")||(K.preventDefault(),v())}),yB("#place").onclick=K=>{K.target.blur(),DA()},H(),DA(),y.hold=/hold/.test(location.hash)?1:0,rA(1/60),(()=>{let _vis=[];kB.traverse(o=>{if(o.visible===!1){_vis.push(o);o.visible=!0}});try{wP.compile(kB,vB)}catch(_){}for(let o of _vis)o.visible=!1})(),r.render(kB,vB,d),await WQ(100),yB("#load").classList.add("off"),gA=performance.now(),requestAnimationFrame(xA),window.__ok=1})().catch(w=>{console.error("Error:",w),yB("#lt").textContent="This browser could not start the game: "+w.message});})();
}catch(e){console.error(e);var lt=document.getElementById('lt');if(lt)lt.textContent='INIT ERROR: '+e.message;}},30))
})();
