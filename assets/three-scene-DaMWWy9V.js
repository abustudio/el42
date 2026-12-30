import{U as Wt,n as Aa,o as Xt,k as Ra,C as ct,p as Hr,a as en,V as Xe,q as ba,r as ft,w as st,s as xt,t as Ci,u as Vr,W as Pi,v as Ot,x as _t,L as dn,H as bt,D as Kt,y as Ct,F as Ln,z as yt,J as Ca,d as Nn,e as wi,K as Pa,f as Yt,X as kr,Y as lt,Z as wa,_ as Rt,$ as Pn,a0 as Ua,a1 as ni,a2 as Mt,a3 as pn,a4 as mn,a5 as Dn,a6 as sn,a7 as Zn,a8 as La,a9 as Da,aa as zt,ab as Tt,ac as vi,ad as un,ae as Ui,af as Ia,ag as Na,ah as xn,ai as ya,aj as Fa,ak as Oa,al as Ba,am as Ga,an as Ha,ao as Va,ap as ka,aq as Wa,ar as za,as as Xa,at as Ya,au as qa,av as Ka,aw as Za,ax as $a,R as Qa,ay as ii,az as kn,aA as Ja,aB as on,aC as ja,aD as eo,aE as Ti,aF as to,aG as Ai,aH as no,aI as io,aJ as ro,aK as Wr,b as et,aL as ao,aM as oo,aN as qt,aO as wn,aP as Yn,aQ as so,aR as Zt,aS as Rn,aT as Ft,aU as lo,aV as zr,aW as Xr,aX as Yr,aY as $n,aZ as qr,a_ as Kr,a$ as Zr,P as $r,b0 as co,b1 as fo,b2 as uo,b3 as po,b4 as Qr,b5 as ho,b6 as mo,b7 as bn,b8 as ri,b9 as ai,ba as oi,bb as si,bc as Li,bd as Di,be as Ii,bf as Ni,bg as yi,bh as Fi,bi as Oi,bj as Bi,bk as Gi,bl as Hi,bm as Vi,bn as ki,bo as Wi,bp as zi,bq as Xi,br as Yi,bs as qi,bt as Ki,bu as Zi,bv as $i,bw as Qi,bx as Ji,by as ji,bz as er,bA as tr,bB as nr,bC as ir,bD as rr,bE as ar,bF as or,bG as sr,bH as lr,bI as _o,bJ as go,bK as vo,bL as So,bM as Eo,bN as xo,bO as Mo,bP as To,bQ as cr,bR as Ao,N as qn,bS as Ro,bT as fr,bU as ur,A as dr,bV as Jr,bW as jr,bX as Qn,bY as bo,bZ as Co,b_ as ea,B as Jn,b$ as Si,E as ta,c0 as na,c1 as Po,c2 as ia,c3 as ra,c4 as aa,c5 as oa,c6 as sa,c7 as la,c8 as ca,c9 as pr,ca as fa,cb as li,cc as ci,cd as wo,ce as Uo,cf as hr,cg as At,ch as Lo,ci as In,cj as _n,l as Do,ck as Io,cl as No,cm as yo,cn as Fo,co as Oo,cp as Bo,cq as Go,cr as Ho,cs as Vo,ct as ko,cu as mr}from"./three-core-jGwMK3xj.js";/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function ua(){let e=null,n=!1,t=null,i=null;function c(s,p){t(s,p),i=e.requestAnimationFrame(c)}return{start:function(){n!==!0&&t!==null&&(i=e.requestAnimationFrame(c),n=!0)},stop:function(){e.cancelAnimationFrame(i),n=!1},setAnimationLoop:function(s){t=s},setContext:function(s){e=s}}}function Wo(e){const n=new WeakMap;function t(M,N){const b=M.array,U=M.usage,A=b.byteLength,m=e.createBuffer();e.bindBuffer(N,m),e.bufferData(N,b,U),M.onUploadCallback();let x;if(b instanceof Float32Array)x=e.FLOAT;else if(typeof Float16Array<"u"&&b instanceof Float16Array)x=e.HALF_FLOAT;else if(b instanceof Uint16Array)M.isFloat16BufferAttribute?x=e.HALF_FLOAT:x=e.UNSIGNED_SHORT;else if(b instanceof Int16Array)x=e.SHORT;else if(b instanceof Uint32Array)x=e.UNSIGNED_INT;else if(b instanceof Int32Array)x=e.INT;else if(b instanceof Int8Array)x=e.BYTE;else if(b instanceof Uint8Array)x=e.UNSIGNED_BYTE;else if(b instanceof Uint8ClampedArray)x=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+b);return{buffer:m,type:x,bytesPerElement:b.BYTES_PER_ELEMENT,version:M.version,size:A}}function i(M,N,b){const U=N.array,A=N.updateRanges;if(e.bindBuffer(b,M),A.length===0)e.bufferSubData(b,0,U);else{A.sort((x,w)=>x.start-w.start);let m=0;for(let x=1;x<A.length;x++){const w=A[m],B=A[x];B.start<=w.start+w.count+1?w.count=Math.max(w.count,B.start+B.count-w.start):(++m,A[m]=B)}A.length=m+1;for(let x=0,w=A.length;x<w;x++){const B=A[x];e.bufferSubData(b,B.start*U.BYTES_PER_ELEMENT,U,B.start,B.count)}N.clearUpdateRanges()}N.onUploadCallback()}function c(M){return M.isInterleavedBufferAttribute&&(M=M.data),n.get(M)}function s(M){M.isInterleavedBufferAttribute&&(M=M.data);const N=n.get(M);N&&(e.deleteBuffer(N.buffer),n.delete(M))}function p(M,N){if(M.isInterleavedBufferAttribute&&(M=M.data),M.isGLBufferAttribute){const U=n.get(M);(!U||U.version<M.version)&&n.set(M,{buffer:M.buffer,type:M.type,bytesPerElement:M.elementSize,version:M.version});return}const b=n.get(M);if(b===void 0)n.set(M,t(M,N));else if(b.version<M.version){if(b.size!==M.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(b.buffer,M,N),b.version=M.version}}return{get:c,remove:s,update:p}}var zo=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Xo=`#ifdef USE_ALPHAHASH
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
#endif`,Yo=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,qo=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ko=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Zo=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$o=`#ifdef USE_AOMAP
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
#endif`,Qo=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Jo=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,jo=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,es=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ts=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ns=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,is=`#ifdef USE_IRIDESCENCE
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
#endif`,rs=`#ifdef USE_BUMPMAP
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
#endif`,as=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,os=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ss=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ls=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,cs=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,fs=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,us=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ds=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,ps=`#define PI 3.141592653589793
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
} // validated`,hs=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ms=`vec3 transformedNormal = objectNormal;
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
#endif`,_s=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,gs=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,vs=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ss=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Es="gl_FragColor = linearToOutputTexel( gl_FragColor );",xs=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ms=`#ifdef USE_ENVMAP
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
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Ts=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,As=`#ifdef USE_ENVMAP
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
#endif`,Rs=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,bs=`#ifdef USE_ENVMAP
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
#endif`,Cs=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ps=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ws=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Us=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ls=`#ifdef USE_GRADIENTMAP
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
}`,Ds=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Is=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ns=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ys=`uniform bool receiveShadow;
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
#endif`,Fs=`#ifdef USE_ENVMAP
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
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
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
#endif`,Os=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Bs=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Gs=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Hs=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Vs=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,ks=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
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
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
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
		return v;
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
	vec3 f0 = material.specularColorBlended;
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Ws=`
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
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#endif`,zs=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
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
#endif`,Xs=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ys=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,qs=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ks=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zs=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,$s=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Qs=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Js=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,js=`#if defined( USE_POINTS_UV )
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
#endif`,el=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,tl=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,nl=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,il=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,rl=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,al=`#ifdef USE_MORPHTARGETS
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
#endif`,ol=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sl=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ll=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,cl=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fl=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ul=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,dl=`#ifdef USE_NORMALMAP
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
#endif`,pl=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,hl=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ml=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,_l=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,gl=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,vl=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Sl=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,El=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,xl=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ml=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Tl=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Al=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Rl=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,bl=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Cl=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Pl=`float getShadowMask() {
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,wl=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ul=`#ifdef USE_SKINNING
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
#endif`,Ll=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Dl=`#ifdef USE_SKINNING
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
#endif`,Il=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Nl=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,yl=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Fl=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ol=`#ifdef USE_TRANSMISSION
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
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Bl=`#ifdef USE_TRANSMISSION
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
#endif`,Gl=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hl=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vl=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kl=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Wl=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,zl=`uniform sampler2D t2D;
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
}`,Xl=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Yl=`#ifdef ENVMAP_TYPE_CUBE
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
}`,ql=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Kl=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zl=`#include <common>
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
}`,$l=`#if DEPTH_PACKING == 3200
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
}`,Ql=`#define DISTANCE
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
}`,Jl=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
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
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,jl=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ec=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tc=`uniform float scale;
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
}`,nc=`uniform vec3 diffuse;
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
}`,ic=`#include <common>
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
}`,rc=`uniform vec3 diffuse;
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
}`,ac=`#define LAMBERT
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
}`,oc=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,sc=`#define MATCAP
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
}`,lc=`#define MATCAP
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
}`,cc=`#define NORMAL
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
}`,fc=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,uc=`#define PHONG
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
}`,dc=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,pc=`#define STANDARD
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
}`,hc=`#define STANDARD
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,mc=`#define TOON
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
}`,_c=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,gc=`uniform float size;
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
}`,vc=`uniform vec3 diffuse;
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
}`,Sc=`#include <common>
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
}`,Ec=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,xc=`uniform float rotation;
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
}`,Mc=`uniform vec3 diffuse;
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
}`,qe={alphahash_fragment:zo,alphahash_pars_fragment:Xo,alphamap_fragment:Yo,alphamap_pars_fragment:qo,alphatest_fragment:Ko,alphatest_pars_fragment:Zo,aomap_fragment:$o,aomap_pars_fragment:Qo,batching_pars_vertex:Jo,batching_vertex:jo,begin_vertex:es,beginnormal_vertex:ts,bsdfs:ns,iridescence_fragment:is,bumpmap_pars_fragment:rs,clipping_planes_fragment:as,clipping_planes_pars_fragment:os,clipping_planes_pars_vertex:ss,clipping_planes_vertex:ls,color_fragment:cs,color_pars_fragment:fs,color_pars_vertex:us,color_vertex:ds,common:ps,cube_uv_reflection_fragment:hs,defaultnormal_vertex:ms,displacementmap_pars_vertex:_s,displacementmap_vertex:gs,emissivemap_fragment:vs,emissivemap_pars_fragment:Ss,colorspace_fragment:Es,colorspace_pars_fragment:xs,envmap_fragment:Ms,envmap_common_pars_fragment:Ts,envmap_pars_fragment:As,envmap_pars_vertex:Rs,envmap_physical_pars_fragment:Fs,envmap_vertex:bs,fog_vertex:Cs,fog_pars_vertex:Ps,fog_fragment:ws,fog_pars_fragment:Us,gradientmap_pars_fragment:Ls,lightmap_pars_fragment:Ds,lights_lambert_fragment:Is,lights_lambert_pars_fragment:Ns,lights_pars_begin:ys,lights_toon_fragment:Os,lights_toon_pars_fragment:Bs,lights_phong_fragment:Gs,lights_phong_pars_fragment:Hs,lights_physical_fragment:Vs,lights_physical_pars_fragment:ks,lights_fragment_begin:Ws,lights_fragment_maps:zs,lights_fragment_end:Xs,logdepthbuf_fragment:Ys,logdepthbuf_pars_fragment:qs,logdepthbuf_pars_vertex:Ks,logdepthbuf_vertex:Zs,map_fragment:$s,map_pars_fragment:Qs,map_particle_fragment:Js,map_particle_pars_fragment:js,metalnessmap_fragment:el,metalnessmap_pars_fragment:tl,morphinstance_vertex:nl,morphcolor_vertex:il,morphnormal_vertex:rl,morphtarget_pars_vertex:al,morphtarget_vertex:ol,normal_fragment_begin:sl,normal_fragment_maps:ll,normal_pars_fragment:cl,normal_pars_vertex:fl,normal_vertex:ul,normalmap_pars_fragment:dl,clearcoat_normal_fragment_begin:pl,clearcoat_normal_fragment_maps:hl,clearcoat_pars_fragment:ml,iridescence_pars_fragment:_l,opaque_fragment:gl,packing:vl,premultiplied_alpha_fragment:Sl,project_vertex:El,dithering_fragment:xl,dithering_pars_fragment:Ml,roughnessmap_fragment:Tl,roughnessmap_pars_fragment:Al,shadowmap_pars_fragment:Rl,shadowmap_pars_vertex:bl,shadowmap_vertex:Cl,shadowmask_pars_fragment:Pl,skinbase_vertex:wl,skinning_pars_vertex:Ul,skinning_vertex:Ll,skinnormal_vertex:Dl,specularmap_fragment:Il,specularmap_pars_fragment:Nl,tonemapping_fragment:yl,tonemapping_pars_fragment:Fl,transmission_fragment:Ol,transmission_pars_fragment:Bl,uv_pars_fragment:Gl,uv_pars_vertex:Hl,uv_vertex:Vl,worldpos_vertex:kl,background_vert:Wl,background_frag:zl,backgroundCube_vert:Xl,backgroundCube_frag:Yl,cube_vert:ql,cube_frag:Kl,depth_vert:Zl,depth_frag:$l,distance_vert:Ql,distance_frag:Jl,equirect_vert:jl,equirect_frag:ec,linedashed_vert:tc,linedashed_frag:nc,meshbasic_vert:ic,meshbasic_frag:rc,meshlambert_vert:ac,meshlambert_frag:oc,meshmatcap_vert:sc,meshmatcap_frag:lc,meshnormal_vert:cc,meshnormal_frag:fc,meshphong_vert:uc,meshphong_frag:dc,meshphysical_vert:pc,meshphysical_frag:hc,meshtoon_vert:mc,meshtoon_frag:_c,points_vert:gc,points_frag:vc,shadow_vert:Sc,shadow_frag:Ec,sprite_vert:xc,sprite_frag:Mc},Ee={common:{diffuse:{value:new ct(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new et}},envmap:{envMap:{value:null},envMapRotation:{value:new et},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new et}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new et}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new et},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new et},normalScale:{value:new Rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new et},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new et}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new et}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new et}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ct(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ct(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0},uvTransform:{value:new et}},sprite:{diffuse:{value:new ct(16777215)},opacity:{value:1},center:{value:new Rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}}},kt={basic:{uniforms:At([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.fog]),vertexShader:qe.meshbasic_vert,fragmentShader:qe.meshbasic_frag},lambert:{uniforms:At([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new ct(0)},envMapIntensity:{value:1}}]),vertexShader:qe.meshlambert_vert,fragmentShader:qe.meshlambert_frag},phong:{uniforms:At([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new ct(0)},specular:{value:new ct(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:qe.meshphong_vert,fragmentShader:qe.meshphong_frag},standard:{uniforms:At([Ee.common,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.roughnessmap,Ee.metalnessmap,Ee.fog,Ee.lights,{emissive:{value:new ct(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag},toon:{uniforms:At([Ee.common,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.gradientmap,Ee.fog,Ee.lights,{emissive:{value:new ct(0)}}]),vertexShader:qe.meshtoon_vert,fragmentShader:qe.meshtoon_frag},matcap:{uniforms:At([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,{matcap:{value:null}}]),vertexShader:qe.meshmatcap_vert,fragmentShader:qe.meshmatcap_frag},points:{uniforms:At([Ee.points,Ee.fog]),vertexShader:qe.points_vert,fragmentShader:qe.points_frag},dashed:{uniforms:At([Ee.common,Ee.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qe.linedashed_vert,fragmentShader:qe.linedashed_frag},depth:{uniforms:At([Ee.common,Ee.displacementmap]),vertexShader:qe.depth_vert,fragmentShader:qe.depth_frag},normal:{uniforms:At([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,{opacity:{value:1}}]),vertexShader:qe.meshnormal_vert,fragmentShader:qe.meshnormal_frag},sprite:{uniforms:At([Ee.sprite,Ee.fog]),vertexShader:qe.sprite_vert,fragmentShader:qe.sprite_frag},background:{uniforms:{uvTransform:{value:new et},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qe.background_vert,fragmentShader:qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new et}},vertexShader:qe.backgroundCube_vert,fragmentShader:qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qe.cube_vert,fragmentShader:qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qe.equirect_vert,fragmentShader:qe.equirect_frag},distance:{uniforms:At([Ee.common,Ee.displacementmap,{referencePosition:{value:new Xe},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qe.distance_vert,fragmentShader:qe.distance_frag},shadow:{uniforms:At([Ee.lights,Ee.fog,{color:{value:new ct(0)},opacity:{value:1}}]),vertexShader:qe.shadow_vert,fragmentShader:qe.shadow_frag}};kt.physical={uniforms:At([kt.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new et},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new et},clearcoatNormalScale:{value:new Rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new et},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new et},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new et},sheen:{value:0},sheenColor:{value:new ct(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new et},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new et},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new et},transmissionSamplerSize:{value:new Rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new et},attenuationDistance:{value:0},attenuationColor:{value:new ct(0)},specularColor:{value:new ct(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new et},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new et},anisotropyVector:{value:new Rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new et}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag};const Wn={r:0,b:0,g:0},nn=new ta,Tc=new en;function Ac(e,n,t,i,c,s){const p=new ct(0);let M=c===!0?0:1,N,b,U=null,A=0,m=null;function x(R){let L=R.isScene===!0?R.background:null;if(L&&L.isTexture){const D=R.backgroundBlurriness>0;L=n.get(L,D)}return L}function w(R){let L=!1;const D=x(R);D===null?d(p,M):D&&D.isColor&&(d(D,1),L=!0);const V=e.xr.getEnvironmentBlendMode();V==="additive"?t.buffers.color.setClear(0,0,0,1,s):V==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(e.autoClear||L)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function B(R,L){const D=x(L);D&&(D.isCubeTexture||D.mapping===Qn)?(b===void 0&&(b=new Yt(new Jn(1,1,1),new qt({name:"BackgroundCubeMaterial",uniforms:Si(kt.backgroundCube.uniforms),vertexShader:kt.backgroundCube.vertexShader,fragmentShader:kt.backgroundCube.fragmentShader,side:Ct,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),b.geometry.deleteAttribute("normal"),b.geometry.deleteAttribute("uv"),b.onBeforeRender=function(V,F,W){this.matrixWorld.copyPosition(W.matrixWorld)},Object.defineProperty(b.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(b)),nn.copy(L.backgroundRotation),nn.x*=-1,nn.y*=-1,nn.z*=-1,D.isCubeTexture&&D.isRenderTargetTexture===!1&&(nn.y*=-1,nn.z*=-1),b.material.uniforms.envMap.value=D,b.material.uniforms.flipEnvMap.value=D.isCubeTexture&&D.isRenderTargetTexture===!1?-1:1,b.material.uniforms.backgroundBlurriness.value=L.backgroundBlurriness,b.material.uniforms.backgroundIntensity.value=L.backgroundIntensity,b.material.uniforms.backgroundRotation.value.setFromMatrix4(Tc.makeRotationFromEuler(nn)),b.material.toneMapped=_t.getTransfer(D.colorSpace)!==lt,(U!==D||A!==D.version||m!==e.toneMapping)&&(b.material.needsUpdate=!0,U=D,A=D.version,m=e.toneMapping),b.layers.enableAll(),R.unshift(b,b.geometry,b.material,0,0,null)):D&&D.isTexture&&(N===void 0&&(N=new Yt(new $r(2,2),new qt({name:"BackgroundMaterial",uniforms:Si(kt.background.uniforms),vertexShader:kt.background.vertexShader,fragmentShader:kt.background.fragmentShader,side:Ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),N.geometry.deleteAttribute("normal"),Object.defineProperty(N.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(N)),N.material.uniforms.t2D.value=D,N.material.uniforms.backgroundIntensity.value=L.backgroundIntensity,N.material.toneMapped=_t.getTransfer(D.colorSpace)!==lt,D.matrixAutoUpdate===!0&&D.updateMatrix(),N.material.uniforms.uvTransform.value.copy(D.matrix),(U!==D||A!==D.version||m!==e.toneMapping)&&(N.material.needsUpdate=!0,U=D,A=D.version,m=e.toneMapping),N.layers.enableAll(),R.unshift(N,N.geometry,N.material,0,0,null))}function d(R,L){R.getRGB(Wn,ea(e)),t.buffers.color.setClear(Wn.r,Wn.g,Wn.b,L,s)}function f(){b!==void 0&&(b.geometry.dispose(),b.material.dispose(),b=void 0),N!==void 0&&(N.geometry.dispose(),N.material.dispose(),N=void 0)}return{getClearColor:function(){return p},setClearColor:function(R,L=1){p.set(R),M=L,d(p,M)},getClearAlpha:function(){return M},setClearAlpha:function(R){M=R,d(p,M)},render:w,addToRenderList:B,dispose:f}}function Rc(e,n){const t=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},c=m(null);let s=c,p=!1;function M(I,X,ee,$,ne){let z=!1;const Y=A(I,$,ee,X);s!==Y&&(s=Y,b(s.object)),z=x(I,$,ee,ne),z&&w(I,$,ee,ne),ne!==null&&n.update(ne,e.ELEMENT_ARRAY_BUFFER),(z||p)&&(p=!1,D(I,X,ee,$),ne!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,n.get(ne).buffer))}function N(){return e.createVertexArray()}function b(I){return e.bindVertexArray(I)}function U(I){return e.deleteVertexArray(I)}function A(I,X,ee,$){const ne=$.wireframe===!0;let z=i[X.id];z===void 0&&(z={},i[X.id]=z);const Y=I.isInstancedMesh===!0?I.id:0;let _e=z[Y];_e===void 0&&(_e={},z[Y]=_e);let he=_e[ee.id];he===void 0&&(he={},_e[ee.id]=he);let Ce=he[ne];return Ce===void 0&&(Ce=m(N()),he[ne]=Ce),Ce}function m(I){const X=[],ee=[],$=[];for(let ne=0;ne<t;ne++)X[ne]=0,ee[ne]=0,$[ne]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:X,enabledAttributes:ee,attributeDivisors:$,object:I,attributes:{},index:null}}function x(I,X,ee,$){const ne=s.attributes,z=X.attributes;let Y=0;const _e=ee.getAttributes();for(const he in _e)if(_e[he].location>=0){const Ne=ne[he];let Me=z[he];if(Me===void 0&&(he==="instanceMatrix"&&I.instanceMatrix&&(Me=I.instanceMatrix),he==="instanceColor"&&I.instanceColor&&(Me=I.instanceColor)),Ne===void 0||Ne.attribute!==Me||Me&&Ne.data!==Me.data)return!0;Y++}return s.attributesNum!==Y||s.index!==$}function w(I,X,ee,$){const ne={},z=X.attributes;let Y=0;const _e=ee.getAttributes();for(const he in _e)if(_e[he].location>=0){let Ne=z[he];Ne===void 0&&(he==="instanceMatrix"&&I.instanceMatrix&&(Ne=I.instanceMatrix),he==="instanceColor"&&I.instanceColor&&(Ne=I.instanceColor));const Me={};Me.attribute=Ne,Ne&&Ne.data&&(Me.data=Ne.data),ne[he]=Me,Y++}s.attributes=ne,s.attributesNum=Y,s.index=$}function B(){const I=s.newAttributes;for(let X=0,ee=I.length;X<ee;X++)I[X]=0}function d(I){f(I,0)}function f(I,X){const ee=s.newAttributes,$=s.enabledAttributes,ne=s.attributeDivisors;ee[I]=1,$[I]===0&&(e.enableVertexAttribArray(I),$[I]=1),ne[I]!==X&&(e.vertexAttribDivisor(I,X),ne[I]=X)}function R(){const I=s.newAttributes,X=s.enabledAttributes;for(let ee=0,$=X.length;ee<$;ee++)X[ee]!==I[ee]&&(e.disableVertexAttribArray(ee),X[ee]=0)}function L(I,X,ee,$,ne,z,Y){Y===!0?e.vertexAttribIPointer(I,X,ee,ne,z):e.vertexAttribPointer(I,X,ee,$,ne,z)}function D(I,X,ee,$){B();const ne=$.attributes,z=ee.getAttributes(),Y=X.defaultAttributeValues;for(const _e in z){const he=z[_e];if(he.location>=0){let Ce=ne[_e];if(Ce===void 0&&(_e==="instanceMatrix"&&I.instanceMatrix&&(Ce=I.instanceMatrix),_e==="instanceColor"&&I.instanceColor&&(Ce=I.instanceColor)),Ce!==void 0){const Ne=Ce.normalized,Me=Ce.itemSize,He=n.get(Ce);if(He===void 0)continue;const rt=He.buffer,tt=He.type,q=He.bytesPerElement,ue=tt===e.INT||tt===e.UNSIGNED_INT||Ce.gpuType===Qr;if(Ce.isInterleavedBufferAttribute){const pe=Ce.data,Ve=pe.stride,ye=Ce.offset;if(pe.isInstancedInterleavedBuffer){for(let Oe=0;Oe<he.locationSize;Oe++)f(he.location+Oe,pe.meshPerAttribute);I.isInstancedMesh!==!0&&$._maxInstanceCount===void 0&&($._maxInstanceCount=pe.meshPerAttribute*pe.count)}else for(let Oe=0;Oe<he.locationSize;Oe++)d(he.location+Oe);e.bindBuffer(e.ARRAY_BUFFER,rt);for(let Oe=0;Oe<he.locationSize;Oe++)L(he.location+Oe,Me/he.locationSize,tt,Ne,Ve*q,(ye+Me/he.locationSize*Oe)*q,ue)}else{if(Ce.isInstancedBufferAttribute){for(let pe=0;pe<he.locationSize;pe++)f(he.location+pe,Ce.meshPerAttribute);I.isInstancedMesh!==!0&&$._maxInstanceCount===void 0&&($._maxInstanceCount=Ce.meshPerAttribute*Ce.count)}else for(let pe=0;pe<he.locationSize;pe++)d(he.location+pe);e.bindBuffer(e.ARRAY_BUFFER,rt);for(let pe=0;pe<he.locationSize;pe++)L(he.location+pe,Me/he.locationSize,tt,Ne,Me*q,Me/he.locationSize*pe*q,ue)}}else if(Y!==void 0){const Ne=Y[_e];if(Ne!==void 0)switch(Ne.length){case 2:e.vertexAttrib2fv(he.location,Ne);break;case 3:e.vertexAttrib3fv(he.location,Ne);break;case 4:e.vertexAttrib4fv(he.location,Ne);break;default:e.vertexAttrib1fv(he.location,Ne)}}}}R()}function V(){S();for(const I in i){const X=i[I];for(const ee in X){const $=X[ee];for(const ne in $){const z=$[ne];for(const Y in z)U(z[Y].object),delete z[Y];delete $[ne]}}delete i[I]}}function F(I){if(i[I.id]===void 0)return;const X=i[I.id];for(const ee in X){const $=X[ee];for(const ne in $){const z=$[ne];for(const Y in z)U(z[Y].object),delete z[Y];delete $[ne]}}delete i[I.id]}function W(I){for(const X in i){const ee=i[X];for(const $ in ee){const ne=ee[$];if(ne[I.id]===void 0)continue;const z=ne[I.id];for(const Y in z)U(z[Y].object),delete z[Y];delete ne[I.id]}}}function h(I){for(const X in i){const ee=i[X],$=I.isInstancedMesh===!0?I.id:0,ne=ee[$];if(ne!==void 0){for(const z in ne){const Y=ne[z];for(const _e in Y)U(Y[_e].object),delete Y[_e];delete ne[z]}delete ee[$],Object.keys(ee).length===0&&delete i[X]}}}function S(){le(),p=!0,s!==c&&(s=c,b(s.object))}function le(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:M,reset:S,resetDefaultState:le,dispose:V,releaseStatesOfGeometry:F,releaseStatesOfObject:h,releaseStatesOfProgram:W,initAttributes:B,enableAttribute:d,disableUnusedAttributes:R}}function bc(e,n,t){let i;function c(b){i=b}function s(b,U){e.drawArrays(i,b,U),t.update(U,i,1)}function p(b,U,A){A!==0&&(e.drawArraysInstanced(i,b,U,A),t.update(U,i,A))}function M(b,U,A){if(A===0)return;n.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,b,0,U,0,A);let x=0;for(let w=0;w<A;w++)x+=U[w];t.update(x,i,1)}function N(b,U,A,m){if(A===0)return;const x=n.get("WEBGL_multi_draw");if(x===null)for(let w=0;w<b.length;w++)p(b[w],U[w],m[w]);else{x.multiDrawArraysInstancedWEBGL(i,b,0,U,0,m,0,A);let w=0;for(let B=0;B<A;B++)w+=U[B]*m[B];t.update(w,i,1)}}this.setMode=c,this.render=s,this.renderInstances=p,this.renderMultiDraw=M,this.renderMultiDrawInstances=N}function Cc(e,n,t,i){let c;function s(){if(c!==void 0)return c;if(n.has("EXT_texture_filter_anisotropic")===!0){const W=n.get("EXT_texture_filter_anisotropic");c=e.getParameter(W.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else c=0;return c}function p(W){return!(W!==Mt&&i.convert(W)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function M(W){const h=W===bt&&(n.has("EXT_color_buffer_half_float")||n.has("EXT_color_buffer_float"));return!(W!==Wt&&i.convert(W)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&W!==Ft&&!h)}function N(W){if(W==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";W="mediump"}return W==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let b=t.precision!==void 0?t.precision:"highp";const U=N(b);U!==b&&(st("WebGLRenderer:",b,"not supported, using",U,"instead."),b=U);const A=t.logarithmicDepthBuffer===!0,m=t.reversedDepthBuffer===!0&&n.has("EXT_clip_control"),x=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),w=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),B=e.getParameter(e.MAX_TEXTURE_SIZE),d=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),f=e.getParameter(e.MAX_VERTEX_ATTRIBS),R=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),L=e.getParameter(e.MAX_VARYING_VECTORS),D=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),V=e.getParameter(e.MAX_SAMPLES),F=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:N,textureFormatReadable:p,textureTypeReadable:M,precision:b,logarithmicDepthBuffer:A,reversedDepthBuffer:m,maxTextures:x,maxVertexTextures:w,maxTextureSize:B,maxCubemapSize:d,maxAttributes:f,maxVertexUniforms:R,maxVaryings:L,maxFragmentUniforms:D,maxSamples:V,samples:F}}function Pc(e){const n=this;let t=null,i=0,c=!1,s=!1;const p=new Wr,M=new et,N={value:null,needsUpdate:!1};this.uniform=N,this.numPlanes=0,this.numIntersection=0,this.init=function(A,m){const x=A.length!==0||m||i!==0||c;return c=m,i=A.length,x},this.beginShadows=function(){s=!0,U(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(A,m){t=U(A,m,0)},this.setState=function(A,m,x){const w=A.clippingPlanes,B=A.clipIntersection,d=A.clipShadows,f=e.get(A);if(!c||w===null||w.length===0||s&&!d)s?U(null):b();else{const R=s?0:i,L=R*4;let D=f.clippingState||null;N.value=D,D=U(w,m,L,x);for(let V=0;V!==L;++V)D[V]=t[V];f.clippingState=D,this.numIntersection=B?this.numPlanes:0,this.numPlanes+=R}};function b(){N.value!==t&&(N.value=t,N.needsUpdate=i>0),n.numPlanes=i,n.numIntersection=0}function U(A,m,x,w){const B=A!==null?A.length:0;let d=null;if(B!==0){if(d=N.value,w!==!0||d===null){const f=x+B*4,R=m.matrixWorldInverse;M.getNormalMatrix(R),(d===null||d.length<f)&&(d=new Float32Array(f));for(let L=0,D=x;L!==B;++L,D+=4)p.copy(A[L]).applyMatrix4(R,M),p.normal.toArray(d,D),d[D+3]=p.constant}N.value=d,N.needsUpdate=!0}return n.numPlanes=B,n.numIntersection=0,d}}const jt=4,_r=[.125,.215,.35,.446,.526,.582],an=20,wc=256,Mn=new kr,gr=new ct;let fi=null,ui=0,di=0,pi=!1;const Uc=new Xe;class vr{constructor(n){this._renderer=n,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(n,t=0,i=.1,c=100,s={}){const{size:p=256,position:M=Uc}=s;fi=this._renderer.getRenderTarget(),ui=this._renderer.getActiveCubeFace(),di=this._renderer.getActiveMipmapLevel(),pi=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(p);const N=this._allocateTargets();return N.depthBuffer=!0,this._sceneToCubeUV(n,i,c,N,M),t>0&&this._blur(N,0,0,t),this._applyPMREM(N),this._cleanup(N),N}fromEquirectangular(n,t=null){return this._fromTexture(n,t)}fromCubemap(n,t=null){return this._fromTexture(n,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=xr(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Er(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(n){this._lodMax=Math.floor(Math.log2(n)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let n=0;n<this._lodMeshes.length;n++)this._lodMeshes[n].geometry.dispose()}_cleanup(n){this._renderer.setRenderTarget(fi,ui,di),this._renderer.xr.enabled=pi,n.scissorTest=!1,fn(n,0,0,n.width,n.height)}_fromTexture(n,t){n.mapping===In||n.mapping===_n?this._setSize(n.image.length===0?16:n.image[0].width||n.image[0].image.width):this._setSize(n.image.width/4),fi=this._renderer.getRenderTarget(),ui=this._renderer.getActiveCubeFace(),di=this._renderer.getActiveMipmapLevel(),pi=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(n,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const n=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Tt,minFilter:Tt,generateMipmaps:!1,type:bt,format:Mt,colorSpace:yt,depthBuffer:!1},c=Sr(n,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==n||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Sr(n,t,i);const{_lodMax:s}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=Lc(s)),this._blurMaterial=Ic(s,n,t),this._ggxMaterial=Dc(s,n,t)}return c}_compileMaterial(n){const t=new Yt(new Nn,n);this._renderer.compile(t,Mn)}_sceneToCubeUV(n,t,i,c,s){const N=new Pn(90,1,t,i),b=[1,-1,1,1,1,1],U=[1,1,1,-1,-1,-1],A=this._renderer,m=A.autoClear,x=A.toneMapping;A.getClearColor(gr),A.toneMapping=Xt,A.autoClear=!1,A.state.buffers.depth.getReversed()&&(A.setRenderTarget(c),A.clearDepth(),A.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Yt(new Jn,new Do({name:"PMREM.Background",side:Ct,depthWrite:!1,depthTest:!1})));const B=this._backgroundBox,d=B.material;let f=!1;const R=n.background;R?R.isColor&&(d.color.copy(R),n.background=null,f=!0):(d.color.copy(gr),f=!0);for(let L=0;L<6;L++){const D=L%3;D===0?(N.up.set(0,b[L],0),N.position.set(s.x,s.y,s.z),N.lookAt(s.x+U[L],s.y,s.z)):D===1?(N.up.set(0,0,b[L]),N.position.set(s.x,s.y,s.z),N.lookAt(s.x,s.y+U[L],s.z)):(N.up.set(0,b[L],0),N.position.set(s.x,s.y,s.z),N.lookAt(s.x,s.y,s.z+U[L]));const V=this._cubeSize;fn(c,D*V,L>2?V:0,V,V),A.setRenderTarget(c),f&&A.render(B,N),A.render(n,N)}A.toneMapping=x,A.autoClear=m,n.background=R}_textureToCubeUV(n,t){const i=this._renderer,c=n.mapping===In||n.mapping===_n;c?(this._cubemapMaterial===null&&(this._cubemapMaterial=xr()),this._cubemapMaterial.uniforms.flipEnvMap.value=n.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Er());const s=c?this._cubemapMaterial:this._equirectMaterial,p=this._lodMeshes[0];p.material=s;const M=s.uniforms;M.envMap.value=n;const N=this._cubeSize;fn(t,0,0,3*N,2*N),i.setRenderTarget(t),i.render(p,Mn)}_applyPMREM(n){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const c=this._lodMeshes.length;for(let s=1;s<c;s++)this._applyGGXFilter(n,s-1,s);t.autoClear=i}_applyGGXFilter(n,t,i){const c=this._renderer,s=this._pingPongRenderTarget,p=this._ggxMaterial,M=this._lodMeshes[i];M.material=p;const N=p.uniforms,b=i/(this._lodMeshes.length-1),U=t/(this._lodMeshes.length-1),A=Math.sqrt(b*b-U*U),m=0+b*1.25,x=A*m,{_lodMax:w}=this,B=this._sizeLods[i],d=3*B*(i>w-jt?i-w+jt:0),f=4*(this._cubeSize-B);N.envMap.value=n.texture,N.roughness.value=x,N.mipInt.value=w-t,fn(s,d,f,3*B,2*B),c.setRenderTarget(s),c.render(M,Mn),N.envMap.value=s.texture,N.roughness.value=0,N.mipInt.value=w-i,fn(n,d,f,3*B,2*B),c.setRenderTarget(n),c.render(M,Mn)}_blur(n,t,i,c,s){const p=this._pingPongRenderTarget;this._halfBlur(n,p,t,i,c,"latitudinal",s),this._halfBlur(p,n,i,i,c,"longitudinal",s)}_halfBlur(n,t,i,c,s,p,M){const N=this._renderer,b=this._blurMaterial;p!=="latitudinal"&&p!=="longitudinal"&&ft("blur direction must be either latitudinal or longitudinal!");const U=3,A=this._lodMeshes[c];A.material=b;const m=b.uniforms,x=this._sizeLods[i]-1,w=isFinite(s)?Math.PI/(2*x):2*Math.PI/(2*an-1),B=s/w,d=isFinite(s)?1+Math.floor(U*B):an;d>an&&st(`sigmaRadians, ${s}, is too large and will clip, as it requested ${d} samples when the maximum is set to ${an}`);const f=[];let R=0;for(let W=0;W<an;++W){const h=W/B,S=Math.exp(-h*h/2);f.push(S),W===0?R+=S:W<d&&(R+=2*S)}for(let W=0;W<f.length;W++)f[W]=f[W]/R;m.envMap.value=n.texture,m.samples.value=d,m.weights.value=f,m.latitudinal.value=p==="latitudinal",M&&(m.poleAxis.value=M);const{_lodMax:L}=this;m.dTheta.value=w,m.mipInt.value=L-i;const D=this._sizeLods[c],V=3*D*(c>L-jt?c-L+jt:0),F=4*(this._cubeSize-D);fn(t,V,F,3*D,2*D),N.setRenderTarget(t),N.render(A,Mn)}}function Lc(e){const n=[],t=[],i=[];let c=e;const s=e-jt+1+_r.length;for(let p=0;p<s;p++){const M=Math.pow(2,c);n.push(M);let N=1/M;p>e-jt?N=_r[p-e+jt-1]:p===0&&(N=0),t.push(N);const b=1/(M-2),U=-b,A=1+b,m=[U,U,A,U,A,A,U,U,A,A,U,A],x=6,w=6,B=3,d=2,f=1,R=new Float32Array(B*w*x),L=new Float32Array(d*w*x),D=new Float32Array(f*w*x);for(let F=0;F<x;F++){const W=F%3*2/3-1,h=F>2?0:-1,S=[W,h,0,W+2/3,h,0,W+2/3,h+1,0,W,h,0,W+2/3,h+1,0,W,h+1,0];R.set(S,B*w*F),L.set(m,d*w*F);const le=[F,F,F,F,F,F];D.set(le,f*w*F)}const V=new Nn;V.setAttribute("position",new wn(R,B)),V.setAttribute("uv",new wn(L,d)),V.setAttribute("faceIndex",new wn(D,f)),i.push(new Yt(V,null)),c>jt&&c--}return{lodMeshes:i,sizeLods:n,sigmas:t}}function Sr(e,n,t){const i=new Ot(e,n,t);return i.texture.mapping=Qn,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function fn(e,n,t,i,c){e.viewport.set(n,t,i,c),e.scissor.set(n,t,i,c)}function Dc(e,n,t){return new qt({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:wc,CUBEUV_TEXEL_WIDTH:1/n,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:jn(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:Zt,depthTest:!1,depthWrite:!1})}function Ic(e,n,t){const i=new Float32Array(an),c=new Xe(0,1,0);return new qt({name:"SphericalGaussianBlur",defines:{n:an,CUBEUV_TEXEL_WIDTH:1/n,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:c}},vertexShader:jn(),fragmentShader:`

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
		`,blending:Zt,depthTest:!1,depthWrite:!1})}function Er(){return new qt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:jn(),fragmentShader:`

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
		`,blending:Zt,depthTest:!1,depthWrite:!1})}function xr(){return new qt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:jn(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Zt,depthTest:!1,depthWrite:!1})}function jn(){return`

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
	`}class da extends Ot{constructor(n=1,t={}){super(n,n,t),this.isWebGLCubeRenderTarget=!0;const i={width:n,height:n,depth:1},c=[i,i,i,i,i,i];this.texture=new na(c),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(n,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},c=new Jn(5,5,5),s=new qt({name:"CubemapFromEquirect",uniforms:Si(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ct,blending:Zt});s.uniforms.tEquirect.value=t;const p=new Yt(c,s),M=t.minFilter;return t.minFilter===dn&&(t.minFilter=Tt),new Po(1,10,this).update(n,p),t.minFilter=M,p.geometry.dispose(),p.material.dispose(),this}clear(n,t=!0,i=!0,c=!0){const s=n.getRenderTarget();for(let p=0;p<6;p++)n.setRenderTarget(this,p),n.clear(t,i,c);n.setRenderTarget(s)}}function Nc(e){let n=new WeakMap,t=new WeakMap,i=null;function c(m,x=!1){return m==null?null:x?p(m):s(m)}function s(m){if(m&&m.isTexture){const x=m.mapping;if(x===li||x===ci)if(n.has(m)){const w=n.get(m).texture;return M(w,m.mapping)}else{const w=m.image;if(w&&w.height>0){const B=new da(w.height);return B.fromEquirectangularTexture(e,m),n.set(m,B),m.addEventListener("dispose",b),M(B.texture,m.mapping)}else return null}}return m}function p(m){if(m&&m.isTexture){const x=m.mapping,w=x===li||x===ci,B=x===In||x===_n;if(w||B){let d=t.get(m);const f=d!==void 0?d.texture.pmremVersion:0;if(m.isRenderTargetTexture&&m.pmremVersion!==f)return i===null&&(i=new vr(e)),d=w?i.fromEquirectangular(m,d):i.fromCubemap(m,d),d.texture.pmremVersion=m.pmremVersion,t.set(m,d),d.texture;if(d!==void 0)return d.texture;{const R=m.image;return w&&R&&R.height>0||B&&R&&N(R)?(i===null&&(i=new vr(e)),d=w?i.fromEquirectangular(m):i.fromCubemap(m),d.texture.pmremVersion=m.pmremVersion,t.set(m,d),m.addEventListener("dispose",U),d.texture):null}}}return m}function M(m,x){return x===li?m.mapping=In:x===ci&&(m.mapping=_n),m}function N(m){let x=0;const w=6;for(let B=0;B<w;B++)m[B]!==void 0&&x++;return x===w}function b(m){const x=m.target;x.removeEventListener("dispose",b);const w=n.get(x);w!==void 0&&(n.delete(x),w.dispose())}function U(m){const x=m.target;x.removeEventListener("dispose",U);const w=t.get(x);w!==void 0&&(t.delete(x),w.dispose())}function A(){n=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:c,dispose:A}}function yc(e){const n={};function t(i){if(n[i]!==void 0)return n[i];const c=e.getExtension(i);return n[i]=c,c}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const c=t(i);return c===null&&Vr("WebGLRenderer: "+i+" extension not supported."),c}}}function Fc(e,n,t,i){const c={},s=new WeakMap;function p(A){const m=A.target;m.index!==null&&n.remove(m.index);for(const w in m.attributes)n.remove(m.attributes[w]);m.removeEventListener("dispose",p),delete c[m.id];const x=s.get(m);x&&(n.remove(x),s.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function M(A,m){return c[m.id]===!0||(m.addEventListener("dispose",p),c[m.id]=!0,t.memory.geometries++),m}function N(A){const m=A.attributes;for(const x in m)n.update(m[x],e.ARRAY_BUFFER)}function b(A){const m=[],x=A.index,w=A.attributes.position;let B=0;if(w===void 0)return;if(x!==null){const R=x.array;B=x.version;for(let L=0,D=R.length;L<D;L+=3){const V=R[L+0],F=R[L+1],W=R[L+2];m.push(V,F,F,W,W,V)}}else{const R=w.array;B=w.version;for(let L=0,D=R.length/3-1;L<D;L+=3){const V=L+0,F=L+1,W=L+2;m.push(V,F,F,W,W,V)}}const d=new(w.count>=65535?wo:Uo)(m,1);d.version=B;const f=s.get(A);f&&n.remove(f),s.set(A,d)}function U(A){const m=s.get(A);if(m){const x=A.index;x!==null&&m.version<x.version&&b(A)}else b(A);return s.get(A)}return{get:M,update:N,getWireframeAttribute:U}}function Oc(e,n,t){let i;function c(m){i=m}let s,p;function M(m){s=m.type,p=m.bytesPerElement}function N(m,x){e.drawElements(i,x,s,m*p),t.update(x,i,1)}function b(m,x,w){w!==0&&(e.drawElementsInstanced(i,x,s,m*p,w),t.update(x,i,w))}function U(m,x,w){if(w===0)return;n.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,x,0,s,m,0,w);let d=0;for(let f=0;f<w;f++)d+=x[f];t.update(d,i,1)}function A(m,x,w,B){if(w===0)return;const d=n.get("WEBGL_multi_draw");if(d===null)for(let f=0;f<m.length;f++)b(m[f]/p,x[f],B[f]);else{d.multiDrawElementsInstancedWEBGL(i,x,0,s,m,0,B,0,w);let f=0;for(let R=0;R<w;R++)f+=x[R]*B[R];t.update(f,i,1)}}this.setMode=c,this.setIndex=M,this.render=N,this.renderInstances=b,this.renderMultiDraw=U,this.renderMultiDrawInstances=A}function Bc(e){const n={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,p,M){switch(t.calls++,p){case e.TRIANGLES:t.triangles+=M*(s/3);break;case e.LINES:t.lines+=M*(s/2);break;case e.LINE_STRIP:t.lines+=M*(s-1);break;case e.LINE_LOOP:t.lines+=M*s;break;case e.POINTS:t.points+=M*s;break;default:ft("WebGLInfo: Unknown draw mode:",p);break}}function c(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:n,render:t,programs:null,autoReset:!0,reset:c,update:i}}function Gc(e,n,t){const i=new WeakMap,c=new xt;function s(p,M,N){const b=p.morphTargetInfluences,U=M.morphAttributes.position||M.morphAttributes.normal||M.morphAttributes.color,A=U!==void 0?U.length:0;let m=i.get(M);if(m===void 0||m.count!==A){let S=function(){W.dispose(),i.delete(M),M.removeEventListener("dispose",S)};m!==void 0&&m.texture.dispose();const x=M.morphAttributes.position!==void 0,w=M.morphAttributes.normal!==void 0,B=M.morphAttributes.color!==void 0,d=M.morphAttributes.position||[],f=M.morphAttributes.normal||[],R=M.morphAttributes.color||[];let L=0;x===!0&&(L=1),w===!0&&(L=2),B===!0&&(L=3);let D=M.attributes.position.count*L,V=1;D>n.maxTextureSize&&(V=Math.ceil(D/n.maxTextureSize),D=n.maxTextureSize);const F=new Float32Array(D*V*4*A),W=new Jr(F,D,V,A);W.type=Ft,W.needsUpdate=!0;const h=L*4;for(let le=0;le<A;le++){const I=d[le],X=f[le],ee=R[le],$=D*V*4*le;for(let ne=0;ne<I.count;ne++){const z=ne*h;x===!0&&(c.fromBufferAttribute(I,ne),F[$+z+0]=c.x,F[$+z+1]=c.y,F[$+z+2]=c.z,F[$+z+3]=0),w===!0&&(c.fromBufferAttribute(X,ne),F[$+z+4]=c.x,F[$+z+5]=c.y,F[$+z+6]=c.z,F[$+z+7]=0),B===!0&&(c.fromBufferAttribute(ee,ne),F[$+z+8]=c.x,F[$+z+9]=c.y,F[$+z+10]=c.z,F[$+z+11]=ee.itemSize===4?c.w:1)}}m={count:A,texture:W,size:new Rt(D,V)},i.set(M,m),M.addEventListener("dispose",S)}if(p.isInstancedMesh===!0&&p.morphTexture!==null)N.getUniforms().setValue(e,"morphTexture",p.morphTexture,t);else{let x=0;for(let B=0;B<b.length;B++)x+=b[B];const w=M.morphTargetsRelative?1:1-x;N.getUniforms().setValue(e,"morphTargetBaseInfluence",w),N.getUniforms().setValue(e,"morphTargetInfluences",b)}N.getUniforms().setValue(e,"morphTargetsTexture",m.texture,t),N.getUniforms().setValue(e,"morphTargetsTextureSize",m.size)}return{update:s}}function Hc(e,n,t,i,c){let s=new WeakMap;function p(b){const U=c.render.frame,A=b.geometry,m=n.get(b,A);if(s.get(m)!==U&&(n.update(m),s.set(m,U)),b.isInstancedMesh&&(b.hasEventListener("dispose",N)===!1&&b.addEventListener("dispose",N),s.get(b)!==U&&(t.update(b.instanceMatrix,e.ARRAY_BUFFER),b.instanceColor!==null&&t.update(b.instanceColor,e.ARRAY_BUFFER),s.set(b,U))),b.isSkinnedMesh){const x=b.skeleton;s.get(x)!==U&&(x.update(),s.set(x,U))}return m}function M(){s=new WeakMap}function N(b){const U=b.target;U.removeEventListener("dispose",N),i.releaseStatesOfObject(U),t.remove(U.instanceMatrix),U.instanceColor!==null&&t.remove(U.instanceColor)}return{update:p,dispose:M}}const Vc={[ca]:"LINEAR_TONE_MAPPING",[la]:"REINHARD_TONE_MAPPING",[sa]:"CINEON_TONE_MAPPING",[oa]:"ACES_FILMIC_TONE_MAPPING",[aa]:"AGX_TONE_MAPPING",[ra]:"NEUTRAL_TONE_MAPPING",[ia]:"CUSTOM_TONE_MAPPING"};function kc(e,n,t,i,c){const s=new Ot(n,t,{type:e,depthBuffer:i,stencilBuffer:c}),p=new Ot(n,t,{type:bt,depthBuffer:!1,stencilBuffer:!1}),M=new Nn;M.setAttribute("position",new wi([-1,3,0,-1,-1,0,3,-1,0],3)),M.setAttribute("uv",new wi([0,2,0,0,2,0],2));const N=new Pa({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),b=new Yt(M,N),U=new kr(-1,1,1,-1,0,1);let A=null,m=null,x=!1,w,B=null,d=[],f=!1;this.setSize=function(R,L){s.setSize(R,L),p.setSize(R,L);for(let D=0;D<d.length;D++){const V=d[D];V.setSize&&V.setSize(R,L)}},this.setEffects=function(R){d=R,f=d.length>0&&d[0].isRenderPass===!0;const L=s.width,D=s.height;for(let V=0;V<d.length;V++){const F=d[V];F.setSize&&F.setSize(L,D)}},this.begin=function(R,L){if(x||R.toneMapping===Xt&&d.length===0)return!1;if(B=L,L!==null){const D=L.width,V=L.height;(s.width!==D||s.height!==V)&&this.setSize(D,V)}return f===!1&&R.setRenderTarget(s),w=R.toneMapping,R.toneMapping=Xt,!0},this.hasRenderPass=function(){return f},this.end=function(R,L){R.toneMapping=w,x=!0;let D=s,V=p;for(let F=0;F<d.length;F++){const W=d[F];if(W.enabled!==!1&&(W.render(R,V,D,L),W.needsSwap!==!1)){const h=D;D=V,V=h}}if(A!==R.outputColorSpace||m!==R.toneMapping){A=R.outputColorSpace,m=R.toneMapping,N.defines={},_t.getTransfer(A)===lt&&(N.defines.SRGB_TRANSFER="");const F=Vc[m];F&&(N.defines[F]=""),N.needsUpdate=!0}N.uniforms.tDiffuse.value=D.texture,R.setRenderTarget(B),R.render(b,U),B=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){s.dispose(),p.dispose(),M.dispose(),N.dispose()}}const pa=new Bo,Ei=new Zn(1,1),ha=new Jr,ma=new Io,_a=new na,Mr=[],Tr=[],Ar=new Float32Array(16),Rr=new Float32Array(9),br=new Float32Array(4);function gn(e,n,t){const i=e[0];if(i<=0||i>0)return e;const c=n*t;let s=Mr[c];if(s===void 0&&(s=new Float32Array(c),Mr[c]=s),n!==0){i.toArray(s,0);for(let p=1,M=0;p!==n;++p)M+=t,e[p].toArray(s,M)}return s}function gt(e,n){if(e.length!==n.length)return!1;for(let t=0,i=e.length;t<i;t++)if(e[t]!==n[t])return!1;return!0}function vt(e,n){for(let t=0,i=n.length;t<i;t++)e[t]=n[t]}function ei(e,n){let t=Tr[n];t===void 0&&(t=new Int32Array(n),Tr[n]=t);for(let i=0;i!==n;++i)t[i]=e.allocateTextureUnit();return t}function Wc(e,n){const t=this.cache;t[0]!==n&&(e.uniform1f(this.addr,n),t[0]=n)}function zc(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2f(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(gt(t,n))return;e.uniform2fv(this.addr,n),vt(t,n)}}function Xc(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3f(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else if(n.r!==void 0)(t[0]!==n.r||t[1]!==n.g||t[2]!==n.b)&&(e.uniform3f(this.addr,n.r,n.g,n.b),t[0]=n.r,t[1]=n.g,t[2]=n.b);else{if(gt(t,n))return;e.uniform3fv(this.addr,n),vt(t,n)}}function Yc(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4f(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(gt(t,n))return;e.uniform4fv(this.addr,n),vt(t,n)}}function qc(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(gt(t,n))return;e.uniformMatrix2fv(this.addr,!1,n),vt(t,n)}else{if(gt(t,i))return;br.set(i),e.uniformMatrix2fv(this.addr,!1,br),vt(t,i)}}function Kc(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(gt(t,n))return;e.uniformMatrix3fv(this.addr,!1,n),vt(t,n)}else{if(gt(t,i))return;Rr.set(i),e.uniformMatrix3fv(this.addr,!1,Rr),vt(t,i)}}function Zc(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(gt(t,n))return;e.uniformMatrix4fv(this.addr,!1,n),vt(t,n)}else{if(gt(t,i))return;Ar.set(i),e.uniformMatrix4fv(this.addr,!1,Ar),vt(t,i)}}function $c(e,n){const t=this.cache;t[0]!==n&&(e.uniform1i(this.addr,n),t[0]=n)}function Qc(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2i(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(gt(t,n))return;e.uniform2iv(this.addr,n),vt(t,n)}}function Jc(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3i(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(gt(t,n))return;e.uniform3iv(this.addr,n),vt(t,n)}}function jc(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4i(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(gt(t,n))return;e.uniform4iv(this.addr,n),vt(t,n)}}function ef(e,n){const t=this.cache;t[0]!==n&&(e.uniform1ui(this.addr,n),t[0]=n)}function tf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2ui(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(gt(t,n))return;e.uniform2uiv(this.addr,n),vt(t,n)}}function nf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3ui(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(gt(t,n))return;e.uniform3uiv(this.addr,n),vt(t,n)}}function rf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4ui(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(gt(t,n))return;e.uniform4uiv(this.addr,n),vt(t,n)}}function af(e,n,t){const i=this.cache,c=t.allocateTextureUnit();i[0]!==c&&(e.uniform1i(this.addr,c),i[0]=c);let s;this.type===e.SAMPLER_2D_SHADOW?(Ei.compareFunction=t.isReversedDepthBuffer()?Ti:Ai,s=Ei):s=pa,t.setTexture2D(n||s,c)}function of(e,n,t){const i=this.cache,c=t.allocateTextureUnit();i[0]!==c&&(e.uniform1i(this.addr,c),i[0]=c),t.setTexture3D(n||ma,c)}function sf(e,n,t){const i=this.cache,c=t.allocateTextureUnit();i[0]!==c&&(e.uniform1i(this.addr,c),i[0]=c),t.setTextureCube(n||_a,c)}function lf(e,n,t){const i=this.cache,c=t.allocateTextureUnit();i[0]!==c&&(e.uniform1i(this.addr,c),i[0]=c),t.setTexture2DArray(n||ha,c)}function cf(e){switch(e){case 5126:return Wc;case 35664:return zc;case 35665:return Xc;case 35666:return Yc;case 35674:return qc;case 35675:return Kc;case 35676:return Zc;case 5124:case 35670:return $c;case 35667:case 35671:return Qc;case 35668:case 35672:return Jc;case 35669:case 35673:return jc;case 5125:return ef;case 36294:return tf;case 36295:return nf;case 36296:return rf;case 35678:case 36198:case 36298:case 36306:case 35682:return af;case 35679:case 36299:case 36307:return of;case 35680:case 36300:case 36308:case 36293:return sf;case 36289:case 36303:case 36311:case 36292:return lf}}function ff(e,n){e.uniform1fv(this.addr,n)}function uf(e,n){const t=gn(n,this.size,2);e.uniform2fv(this.addr,t)}function df(e,n){const t=gn(n,this.size,3);e.uniform3fv(this.addr,t)}function pf(e,n){const t=gn(n,this.size,4);e.uniform4fv(this.addr,t)}function hf(e,n){const t=gn(n,this.size,4);e.uniformMatrix2fv(this.addr,!1,t)}function mf(e,n){const t=gn(n,this.size,9);e.uniformMatrix3fv(this.addr,!1,t)}function _f(e,n){const t=gn(n,this.size,16);e.uniformMatrix4fv(this.addr,!1,t)}function gf(e,n){e.uniform1iv(this.addr,n)}function vf(e,n){e.uniform2iv(this.addr,n)}function Sf(e,n){e.uniform3iv(this.addr,n)}function Ef(e,n){e.uniform4iv(this.addr,n)}function xf(e,n){e.uniform1uiv(this.addr,n)}function Mf(e,n){e.uniform2uiv(this.addr,n)}function Tf(e,n){e.uniform3uiv(this.addr,n)}function Af(e,n){e.uniform4uiv(this.addr,n)}function Rf(e,n,t){const i=this.cache,c=n.length,s=ei(t,c);gt(i,s)||(e.uniform1iv(this.addr,s),vt(i,s));let p;this.type===e.SAMPLER_2D_SHADOW?p=Ei:p=pa;for(let M=0;M!==c;++M)t.setTexture2D(n[M]||p,s[M])}function bf(e,n,t){const i=this.cache,c=n.length,s=ei(t,c);gt(i,s)||(e.uniform1iv(this.addr,s),vt(i,s));for(let p=0;p!==c;++p)t.setTexture3D(n[p]||ma,s[p])}function Cf(e,n,t){const i=this.cache,c=n.length,s=ei(t,c);gt(i,s)||(e.uniform1iv(this.addr,s),vt(i,s));for(let p=0;p!==c;++p)t.setTextureCube(n[p]||_a,s[p])}function Pf(e,n,t){const i=this.cache,c=n.length,s=ei(t,c);gt(i,s)||(e.uniform1iv(this.addr,s),vt(i,s));for(let p=0;p!==c;++p)t.setTexture2DArray(n[p]||ha,s[p])}function wf(e){switch(e){case 5126:return ff;case 35664:return uf;case 35665:return df;case 35666:return pf;case 35674:return hf;case 35675:return mf;case 35676:return _f;case 5124:case 35670:return gf;case 35667:case 35671:return vf;case 35668:case 35672:return Sf;case 35669:case 35673:return Ef;case 5125:return xf;case 36294:return Mf;case 36295:return Tf;case 36296:return Af;case 35678:case 36198:case 36298:case 36306:case 35682:return Rf;case 35679:case 36299:case 36307:return bf;case 35680:case 36300:case 36308:case 36293:return Cf;case 36289:case 36303:case 36311:case 36292:return Pf}}class Uf{constructor(n,t,i){this.id=n,this.addr=i,this.cache=[],this.type=t.type,this.setValue=cf(t.type)}}class Lf{constructor(n,t,i){this.id=n,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=wf(t.type)}}class Df{constructor(n){this.id=n,this.seq=[],this.map={}}setValue(n,t,i){const c=this.seq;for(let s=0,p=c.length;s!==p;++s){const M=c[s];M.setValue(n,t[M.id],i)}}}const hi=/(\w+)(\])?(\[|\.)?/g;function Cr(e,n){e.seq.push(n),e.map[n.id]=n}function If(e,n,t){const i=e.name,c=i.length;for(hi.lastIndex=0;;){const s=hi.exec(i),p=hi.lastIndex;let M=s[1];const N=s[2]==="]",b=s[3];if(N&&(M=M|0),b===void 0||b==="["&&p+2===c){Cr(t,b===void 0?new Uf(M,e,n):new Lf(M,e,n));break}else{let A=t.map[M];A===void 0&&(A=new Df(M),Cr(t,A)),t=A}}}class Kn{constructor(n,t){this.seq=[],this.map={};const i=n.getProgramParameter(t,n.ACTIVE_UNIFORMS);for(let p=0;p<i;++p){const M=n.getActiveUniform(t,p),N=n.getUniformLocation(t,M.name);If(M,N,this)}const c=[],s=[];for(const p of this.seq)p.type===n.SAMPLER_2D_SHADOW||p.type===n.SAMPLER_CUBE_SHADOW||p.type===n.SAMPLER_2D_ARRAY_SHADOW?c.push(p):s.push(p);c.length>0&&(this.seq=c.concat(s))}setValue(n,t,i,c){const s=this.map[t];s!==void 0&&s.setValue(n,i,c)}setOptional(n,t,i){const c=t[i];c!==void 0&&this.setValue(n,i,c)}static upload(n,t,i,c){for(let s=0,p=t.length;s!==p;++s){const M=t[s],N=i[M.id];N.needsUpdate!==!1&&M.setValue(n,N.value,c)}}static seqWithValue(n,t){const i=[];for(let c=0,s=n.length;c!==s;++c){const p=n[c];p.id in t&&i.push(p)}return i}}function Pr(e,n,t){const i=e.createShader(n);return e.shaderSource(i,t),e.compileShader(i),i}const Nf=37297;let yf=0;function Ff(e,n){const t=e.split(`
`),i=[],c=Math.max(n-6,0),s=Math.min(n+6,t.length);for(let p=c;p<s;p++){const M=p+1;i.push(`${M===n?">":" "} ${M}: ${t[p]}`)}return i.join(`
`)}const wr=new et;function Of(e){_t._getMatrix(wr,_t.workingColorSpace,e);const n=`mat3( ${wr.elements.map(t=>t.toFixed(4))} )`;switch(_t.getTransfer(e)){case fa:return[n,"LinearTransferOETF"];case lt:return[n,"sRGBTransferOETF"];default:return st("WebGLProgram: Unsupported color space: ",e),[n,"LinearTransferOETF"]}}function Ur(e,n,t){const i=e.getShaderParameter(n,e.COMPILE_STATUS),s=(e.getShaderInfoLog(n)||"").trim();if(i&&s==="")return"";const p=/ERROR: 0:(\d+)/.exec(s);if(p){const M=parseInt(p[1]);return t.toUpperCase()+`

`+s+`

`+Ff(e.getShaderSource(n),M)}else return s}function Bf(e,n){const t=Of(n);return[`vec4 ${e}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}const Gf={[ca]:"Linear",[la]:"Reinhard",[sa]:"Cineon",[oa]:"ACESFilmic",[aa]:"AgX",[ra]:"Neutral",[ia]:"Custom"};function Hf(e,n){const t=Gf[n];return t===void 0?(st("WebGLProgram: Unsupported toneMapping:",n),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const zn=new Xe;function Vf(){_t.getLuminanceCoefficients(zn);const e=zn.x.toFixed(4),n=zn.y.toFixed(4),t=zn.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${n}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function kf(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Cn).join(`
`)}function Wf(e){const n=[];for(const t in e){const i=e[t];i!==!1&&n.push("#define "+t+" "+i)}return n.join(`
`)}function zf(e,n){const t={},i=e.getProgramParameter(n,e.ACTIVE_ATTRIBUTES);for(let c=0;c<i;c++){const s=e.getActiveAttrib(n,c),p=s.name;let M=1;s.type===e.FLOAT_MAT2&&(M=2),s.type===e.FLOAT_MAT3&&(M=3),s.type===e.FLOAT_MAT4&&(M=4),t[p]={type:s.type,location:e.getAttribLocation(n,p),locationSize:M}}return t}function Cn(e){return e!==""}function Lr(e,n){const t=n.numSpotLightShadows+n.numSpotLightMaps-n.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,n.numDirLights).replace(/NUM_SPOT_LIGHTS/g,n.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,n.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,n.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,n.numPointLights).replace(/NUM_HEMI_LIGHTS/g,n.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,n.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,n.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,n.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,n.numPointLightShadows)}function Dr(e,n){return e.replace(/NUM_CLIPPING_PLANES/g,n.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,n.numClippingPlanes-n.numClipIntersection)}const Xf=/^[ \t]*#include +<([\w\d./]+)>/gm;function xi(e){return e.replace(Xf,qf)}const Yf=new Map;function qf(e,n){let t=qe[n];if(t===void 0){const i=Yf.get(n);if(i!==void 0)t=qe[i],st('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',n,i);else throw new Error("Can not resolve #include <"+n+">")}return xi(t)}const Kf=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ir(e){return e.replace(Kf,Zf)}function Zf(e,n,t,i){let c="";for(let s=parseInt(n);s<parseInt(t);s++)c+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return c}function Nr(e){let n=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision==="highp"?n+=`
#define HIGH_PRECISION`:e.precision==="mediump"?n+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(n+=`
#define LOW_PRECISION`),n}const $f={[Yn]:"SHADOWMAP_TYPE_PCF",[Rn]:"SHADOWMAP_TYPE_VSM"};function Qf(e){return $f[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Jf={[In]:"ENVMAP_TYPE_CUBE",[_n]:"ENVMAP_TYPE_CUBE",[Qn]:"ENVMAP_TYPE_CUBE_UV"};function jf(e){return e.envMap===!1?"ENVMAP_TYPE_CUBE":Jf[e.envMapMode]||"ENVMAP_TYPE_CUBE"}const eu={[_n]:"ENVMAP_MODE_REFRACTION"};function tu(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":eu[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}const nu={[Oo]:"ENVMAP_BLENDING_MULTIPLY",[Fo]:"ENVMAP_BLENDING_MIX",[yo]:"ENVMAP_BLENDING_ADD"};function iu(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":nu[e.combine]||"ENVMAP_BLENDING_NONE"}function ru(e){const n=e.envMapCubeUVHeight;if(n===null)return null;const t=Math.log2(n)-2,i=1/n;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function au(e,n,t,i){const c=e.getContext(),s=t.defines;let p=t.vertexShader,M=t.fragmentShader;const N=Qf(t),b=jf(t),U=tu(t),A=iu(t),m=ru(t),x=kf(t),w=Wf(s),B=c.createProgram();let d,f,R=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,w].filter(Cn).join(`
`),d.length>0&&(d+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,w].filter(Cn).join(`
`),f.length>0&&(f+=`
`)):(d=[Nr(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,w,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+U:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+N:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Cn).join(`
`),f=[Nr(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,w,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+b:"",t.envMap?"#define "+U:"",t.envMap?"#define "+A:"",m?"#define CUBEUV_TEXEL_WIDTH "+m.texelWidth:"",m?"#define CUBEUV_TEXEL_HEIGHT "+m.texelHeight:"",m?"#define CUBEUV_MAX_MIP "+m.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+N:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Xt?"#define TONE_MAPPING":"",t.toneMapping!==Xt?qe.tonemapping_pars_fragment:"",t.toneMapping!==Xt?Hf("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",qe.colorspace_pars_fragment,Bf("linearToOutputTexel",t.outputColorSpace),Vf(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Cn).join(`
`)),p=xi(p),p=Lr(p,t),p=Dr(p,t),M=xi(M),M=Lr(M,t),M=Dr(M,t),p=Ir(p),M=Ir(M),t.isRawShaderMaterial!==!0&&(R=`#version 300 es
`,d=[x,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+d,f=["#define varying in",t.glslVersion===hr?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===hr?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const L=R+d+p,D=R+f+M,V=Pr(c,c.VERTEX_SHADER,L),F=Pr(c,c.FRAGMENT_SHADER,D);c.attachShader(B,V),c.attachShader(B,F),t.index0AttributeName!==void 0?c.bindAttribLocation(B,0,t.index0AttributeName):t.morphTargets===!0&&c.bindAttribLocation(B,0,"position"),c.linkProgram(B);function W(I){if(e.debug.checkShaderErrors){const X=c.getProgramInfoLog(B)||"",ee=c.getShaderInfoLog(V)||"",$=c.getShaderInfoLog(F)||"",ne=X.trim(),z=ee.trim(),Y=$.trim();let _e=!0,he=!0;if(c.getProgramParameter(B,c.LINK_STATUS)===!1)if(_e=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(c,B,V,F);else{const Ce=Ur(c,V,"vertex"),Ne=Ur(c,F,"fragment");ft("THREE.WebGLProgram: Shader Error "+c.getError()+" - VALIDATE_STATUS "+c.getProgramParameter(B,c.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+ne+`
`+Ce+`
`+Ne)}else ne!==""?st("WebGLProgram: Program Info Log:",ne):(z===""||Y==="")&&(he=!1);he&&(I.diagnostics={runnable:_e,programLog:ne,vertexShader:{log:z,prefix:d},fragmentShader:{log:Y,prefix:f}})}c.deleteShader(V),c.deleteShader(F),h=new Kn(c,B),S=zf(c,B)}let h;this.getUniforms=function(){return h===void 0&&W(this),h};let S;this.getAttributes=function(){return S===void 0&&W(this),S};let le=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return le===!1&&(le=c.getProgramParameter(B,Nf)),le},this.destroy=function(){i.releaseStatesOfProgram(this),c.deleteProgram(B),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=yf++,this.cacheKey=n,this.usedTimes=1,this.program=B,this.vertexShader=V,this.fragmentShader=F,this}let ou=0;class su{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(n){const t=n.vertexShader,i=n.fragmentShader,c=this._getShaderStage(t),s=this._getShaderStage(i),p=this._getShaderCacheForMaterial(n);return p.has(c)===!1&&(p.add(c),c.usedTimes++),p.has(s)===!1&&(p.add(s),s.usedTimes++),this}remove(n){const t=this.materialCache.get(n);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(n),this}getVertexShaderID(n){return this._getShaderStage(n.vertexShader).id}getFragmentShaderID(n){return this._getShaderStage(n.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(n){const t=this.materialCache;let i=t.get(n);return i===void 0&&(i=new Set,t.set(n,i)),i}_getShaderStage(n){const t=this.shaderCache;let i=t.get(n);return i===void 0&&(i=new lu(n),t.set(n,i)),i}}class lu{constructor(n){this.id=ou++,this.code=n,this.usedTimes=0}}function cu(e,n,t,i,c,s){const p=new Lo,M=new su,N=new Set,b=[],U=new Map,A=i.logarithmicDepthBuffer;let m=i.precision;const x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function w(h){return N.add(h),h===0?"uv":`uv${h}`}function B(h,S,le,I,X){const ee=I.fog,$=X.geometry,ne=h.isMeshStandardMaterial||h.isMeshLambertMaterial||h.isMeshPhongMaterial?I.environment:null,z=h.isMeshStandardMaterial||h.isMeshLambertMaterial&&!h.envMap||h.isMeshPhongMaterial&&!h.envMap,Y=n.get(h.envMap||ne,z),_e=Y&&Y.mapping===Qn?Y.image.height:null,he=x[h.type];h.precision!==null&&(m=i.getMaxPrecision(h.precision),m!==h.precision&&st("WebGLProgram.getParameters:",h.precision,"not supported, using",m,"instead."));const Ce=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Ne=Ce!==void 0?Ce.length:0;let Me=0;$.morphAttributes.position!==void 0&&(Me=1),$.morphAttributes.normal!==void 0&&(Me=2),$.morphAttributes.color!==void 0&&(Me=3);let He,rt,tt,q;if(he){const nt=kt[he];He=nt.vertexShader,rt=nt.fragmentShader}else He=h.vertexShader,rt=h.fragmentShader,M.update(h),tt=M.getVertexShaderID(h),q=M.getFragmentShaderID(h);const ue=e.getRenderTarget(),pe=e.state.buffers.depth.getReversed(),Ve=X.isInstancedMesh===!0,ye=X.isBatchedMesh===!0,Oe=!!h.map,dt=!!h.matcap,Ke=!!Y,Je=!!h.aoMap,it=!!h.lightMap,Ye=!!h.bumpMap,pt=!!h.normalMap,C=!!h.displacementMap,ht=!!h.emissiveMap,Qe=!!h.metalnessMap,at=!!h.roughnessMap,Pe=h.anisotropy>0,_=h.clearcoat>0,o=h.dispersion>0,y=h.iridescence>0,te=h.sheen>0,ae=h.transmission>0,J=Pe&&!!h.anisotropyMap,Ae=_&&!!h.clearcoatMap,me=_&&!!h.clearcoatNormalMap,Ie=_&&!!h.clearcoatRoughnessMap,Be=y&&!!h.iridescenceMap,fe=y&&!!h.iridescenceThicknessMap,ce=te&&!!h.sheenColorMap,xe=te&&!!h.sheenRoughnessMap,Re=!!h.specularMap,Se=!!h.specularColorMap,Fe=!!h.specularIntensityMap,P=ae&&!!h.transmissionMap,ge=ae&&!!h.thicknessMap,k=!!h.gradientMap,Te=!!h.alphaMap,de=h.alphaTest>0,Q=!!h.alphaHash,be=!!h.extensions;let ke=Xt;h.toneMapped&&(ue===null||ue.isXRRenderTarget===!0)&&(ke=e.toneMapping);const ot={shaderID:he,shaderType:h.type,shaderName:h.name,vertexShader:He,fragmentShader:rt,defines:h.defines,customVertexShaderID:tt,customFragmentShaderID:q,isRawShaderMaterial:h.isRawShaderMaterial===!0,glslVersion:h.glslVersion,precision:m,batching:ye,batchingColor:ye&&X._colorsTexture!==null,instancing:Ve,instancingColor:Ve&&X.instanceColor!==null,instancingMorph:Ve&&X.morphTexture!==null,outputColorSpace:ue===null?e.outputColorSpace:ue.isXRRenderTarget===!0?ue.texture.colorSpace:yt,alphaToCoverage:!!h.alphaToCoverage,map:Oe,matcap:dt,envMap:Ke,envMapMode:Ke&&Y.mapping,envMapCubeUVHeight:_e,aoMap:Je,lightMap:it,bumpMap:Ye,normalMap:pt,displacementMap:C,emissiveMap:ht,normalMapObjectSpace:pt&&h.normalMapType===Co,normalMapTangentSpace:pt&&h.normalMapType===bo,metalnessMap:Qe,roughnessMap:at,anisotropy:Pe,anisotropyMap:J,clearcoat:_,clearcoatMap:Ae,clearcoatNormalMap:me,clearcoatRoughnessMap:Ie,dispersion:o,iridescence:y,iridescenceMap:Be,iridescenceThicknessMap:fe,sheen:te,sheenColorMap:ce,sheenRoughnessMap:xe,specularMap:Re,specularColorMap:Se,specularIntensityMap:Fe,transmission:ae,transmissionMap:P,thicknessMap:ge,gradientMap:k,opaque:h.transparent===!1&&h.blending===qn&&h.alphaToCoverage===!1,alphaMap:Te,alphaTest:de,alphaHash:Q,combine:h.combine,mapUv:Oe&&w(h.map.channel),aoMapUv:Je&&w(h.aoMap.channel),lightMapUv:it&&w(h.lightMap.channel),bumpMapUv:Ye&&w(h.bumpMap.channel),normalMapUv:pt&&w(h.normalMap.channel),displacementMapUv:C&&w(h.displacementMap.channel),emissiveMapUv:ht&&w(h.emissiveMap.channel),metalnessMapUv:Qe&&w(h.metalnessMap.channel),roughnessMapUv:at&&w(h.roughnessMap.channel),anisotropyMapUv:J&&w(h.anisotropyMap.channel),clearcoatMapUv:Ae&&w(h.clearcoatMap.channel),clearcoatNormalMapUv:me&&w(h.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ie&&w(h.clearcoatRoughnessMap.channel),iridescenceMapUv:Be&&w(h.iridescenceMap.channel),iridescenceThicknessMapUv:fe&&w(h.iridescenceThicknessMap.channel),sheenColorMapUv:ce&&w(h.sheenColorMap.channel),sheenRoughnessMapUv:xe&&w(h.sheenRoughnessMap.channel),specularMapUv:Re&&w(h.specularMap.channel),specularColorMapUv:Se&&w(h.specularColorMap.channel),specularIntensityMapUv:Fe&&w(h.specularIntensityMap.channel),transmissionMapUv:P&&w(h.transmissionMap.channel),thicknessMapUv:ge&&w(h.thicknessMap.channel),alphaMapUv:Te&&w(h.alphaMap.channel),vertexTangents:!!$.attributes.tangent&&(pt||Pe),vertexColors:h.vertexColors,vertexAlphas:h.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,pointsUvs:X.isPoints===!0&&!!$.attributes.uv&&(Oe||Te),fog:!!ee,useFog:h.fog===!0,fogExp2:!!ee&&ee.isFogExp2,flatShading:h.wireframe===!1&&(h.flatShading===!0||$.attributes.normal===void 0&&pt===!1&&(h.isMeshLambertMaterial||h.isMeshPhongMaterial||h.isMeshStandardMaterial||h.isMeshPhysicalMaterial)),sizeAttenuation:h.sizeAttenuation===!0,logarithmicDepthBuffer:A,reversedDepthBuffer:pe,skinning:X.isSkinnedMesh===!0,morphTargets:$.morphAttributes.position!==void 0,morphNormals:$.morphAttributes.normal!==void 0,morphColors:$.morphAttributes.color!==void 0,morphTargetsCount:Ne,morphTextureStride:Me,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:h.dithering,shadowMapEnabled:e.shadowMap.enabled&&le.length>0,shadowMapType:e.shadowMap.type,toneMapping:ke,decodeVideoTexture:Oe&&h.map.isVideoTexture===!0&&_t.getTransfer(h.map.colorSpace)===lt,decodeVideoTextureEmissive:ht&&h.emissiveMap.isVideoTexture===!0&&_t.getTransfer(h.emissiveMap.colorSpace)===lt,premultipliedAlpha:h.premultipliedAlpha,doubleSided:h.side===Kt,flipSided:h.side===Ct,useDepthPacking:h.depthPacking>=0,depthPacking:h.depthPacking||0,index0AttributeName:h.index0AttributeName,extensionClipCullDistance:be&&h.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(be&&h.extensions.multiDraw===!0||ye)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:h.customProgramCacheKey()};return ot.vertexUv1s=N.has(1),ot.vertexUv2s=N.has(2),ot.vertexUv3s=N.has(3),N.clear(),ot}function d(h){const S=[];if(h.shaderID?S.push(h.shaderID):(S.push(h.customVertexShaderID),S.push(h.customFragmentShaderID)),h.defines!==void 0)for(const le in h.defines)S.push(le),S.push(h.defines[le]);return h.isRawShaderMaterial===!1&&(f(S,h),R(S,h),S.push(e.outputColorSpace)),S.push(h.customProgramCacheKey),S.join()}function f(h,S){h.push(S.precision),h.push(S.outputColorSpace),h.push(S.envMapMode),h.push(S.envMapCubeUVHeight),h.push(S.mapUv),h.push(S.alphaMapUv),h.push(S.lightMapUv),h.push(S.aoMapUv),h.push(S.bumpMapUv),h.push(S.normalMapUv),h.push(S.displacementMapUv),h.push(S.emissiveMapUv),h.push(S.metalnessMapUv),h.push(S.roughnessMapUv),h.push(S.anisotropyMapUv),h.push(S.clearcoatMapUv),h.push(S.clearcoatNormalMapUv),h.push(S.clearcoatRoughnessMapUv),h.push(S.iridescenceMapUv),h.push(S.iridescenceThicknessMapUv),h.push(S.sheenColorMapUv),h.push(S.sheenRoughnessMapUv),h.push(S.specularMapUv),h.push(S.specularColorMapUv),h.push(S.specularIntensityMapUv),h.push(S.transmissionMapUv),h.push(S.thicknessMapUv),h.push(S.combine),h.push(S.fogExp2),h.push(S.sizeAttenuation),h.push(S.morphTargetsCount),h.push(S.morphAttributeCount),h.push(S.numDirLights),h.push(S.numPointLights),h.push(S.numSpotLights),h.push(S.numSpotLightMaps),h.push(S.numHemiLights),h.push(S.numRectAreaLights),h.push(S.numDirLightShadows),h.push(S.numPointLightShadows),h.push(S.numSpotLightShadows),h.push(S.numSpotLightShadowsWithMaps),h.push(S.numLightProbes),h.push(S.shadowMapType),h.push(S.toneMapping),h.push(S.numClippingPlanes),h.push(S.numClipIntersection),h.push(S.depthPacking)}function R(h,S){p.disableAll(),S.instancing&&p.enable(0),S.instancingColor&&p.enable(1),S.instancingMorph&&p.enable(2),S.matcap&&p.enable(3),S.envMap&&p.enable(4),S.normalMapObjectSpace&&p.enable(5),S.normalMapTangentSpace&&p.enable(6),S.clearcoat&&p.enable(7),S.iridescence&&p.enable(8),S.alphaTest&&p.enable(9),S.vertexColors&&p.enable(10),S.vertexAlphas&&p.enable(11),S.vertexUv1s&&p.enable(12),S.vertexUv2s&&p.enable(13),S.vertexUv3s&&p.enable(14),S.vertexTangents&&p.enable(15),S.anisotropy&&p.enable(16),S.alphaHash&&p.enable(17),S.batching&&p.enable(18),S.dispersion&&p.enable(19),S.batchingColor&&p.enable(20),S.gradientMap&&p.enable(21),h.push(p.mask),p.disableAll(),S.fog&&p.enable(0),S.useFog&&p.enable(1),S.flatShading&&p.enable(2),S.logarithmicDepthBuffer&&p.enable(3),S.reversedDepthBuffer&&p.enable(4),S.skinning&&p.enable(5),S.morphTargets&&p.enable(6),S.morphNormals&&p.enable(7),S.morphColors&&p.enable(8),S.premultipliedAlpha&&p.enable(9),S.shadowMapEnabled&&p.enable(10),S.doubleSided&&p.enable(11),S.flipSided&&p.enable(12),S.useDepthPacking&&p.enable(13),S.dithering&&p.enable(14),S.transmission&&p.enable(15),S.sheen&&p.enable(16),S.opaque&&p.enable(17),S.pointsUvs&&p.enable(18),S.decodeVideoTexture&&p.enable(19),S.decodeVideoTextureEmissive&&p.enable(20),S.alphaToCoverage&&p.enable(21),h.push(p.mask)}function L(h){const S=x[h.type];let le;if(S){const I=kt[S];le=jr.clone(I.uniforms)}else le=h.uniforms;return le}function D(h,S){let le=U.get(S);return le!==void 0?++le.usedTimes:(le=new au(e,S,h,c),b.push(le),U.set(S,le)),le}function V(h){if(--h.usedTimes===0){const S=b.indexOf(h);b[S]=b[b.length-1],b.pop(),U.delete(h.cacheKey),h.destroy()}}function F(h){M.remove(h)}function W(){M.dispose()}return{getParameters:B,getProgramCacheKey:d,getUniforms:L,acquireProgram:D,releaseProgram:V,releaseShaderCache:F,programs:b,dispose:W}}function fu(){let e=new WeakMap;function n(p){return e.has(p)}function t(p){let M=e.get(p);return M===void 0&&(M={},e.set(p,M)),M}function i(p){e.delete(p)}function c(p,M,N){e.get(p)[M]=N}function s(){e=new WeakMap}return{has:n,get:t,remove:i,update:c,dispose:s}}function uu(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.material.id!==n.material.id?e.material.id-n.material.id:e.materialVariant!==n.materialVariant?e.materialVariant-n.materialVariant:e.z!==n.z?e.z-n.z:e.id-n.id}function yr(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.z!==n.z?n.z-e.z:e.id-n.id}function Fr(){const e=[];let n=0;const t=[],i=[],c=[];function s(){n=0,t.length=0,i.length=0,c.length=0}function p(m){let x=0;return m.isInstancedMesh&&(x+=2),m.isSkinnedMesh&&(x+=1),x}function M(m,x,w,B,d,f){let R=e[n];return R===void 0?(R={id:m.id,object:m,geometry:x,material:w,materialVariant:p(m),groupOrder:B,renderOrder:m.renderOrder,z:d,group:f},e[n]=R):(R.id=m.id,R.object=m,R.geometry=x,R.material=w,R.materialVariant=p(m),R.groupOrder=B,R.renderOrder=m.renderOrder,R.z=d,R.group=f),n++,R}function N(m,x,w,B,d,f){const R=M(m,x,w,B,d,f);w.transmission>0?i.push(R):w.transparent===!0?c.push(R):t.push(R)}function b(m,x,w,B,d,f){const R=M(m,x,w,B,d,f);w.transmission>0?i.unshift(R):w.transparent===!0?c.unshift(R):t.unshift(R)}function U(m,x){t.length>1&&t.sort(m||uu),i.length>1&&i.sort(x||yr),c.length>1&&c.sort(x||yr)}function A(){for(let m=n,x=e.length;m<x;m++){const w=e[m];if(w.id===null)break;w.id=null,w.object=null,w.geometry=null,w.material=null,w.group=null}}return{opaque:t,transmissive:i,transparent:c,init:s,push:N,unshift:b,finish:A,sort:U}}function du(){let e=new WeakMap;function n(i,c){const s=e.get(i);let p;return s===void 0?(p=new Fr,e.set(i,[p])):c>=s.length?(p=new Fr,s.push(p)):p=s[c],p}function t(){e=new WeakMap}return{get:n,dispose:t}}function pu(){const e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"DirectionalLight":t={direction:new Xe,color:new ct};break;case"SpotLight":t={position:new Xe,direction:new Xe,color:new ct,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new Xe,color:new ct,distance:0,decay:0};break;case"HemisphereLight":t={direction:new Xe,skyColor:new ct,groundColor:new ct};break;case"RectAreaLight":t={color:new ct,position:new Xe,halfWidth:new Xe,halfHeight:new Xe};break}return e[n.id]=t,t}}}function hu(){const e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[n.id]=t,t}}}let mu=0;function _u(e,n){return(n.castShadow?2:0)-(e.castShadow?2:0)+(n.map?1:0)-(e.map?1:0)}function gu(e){const n=new pu,t=hu(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let b=0;b<9;b++)i.probe.push(new Xe);const c=new Xe,s=new en,p=new en;function M(b){let U=0,A=0,m=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let x=0,w=0,B=0,d=0,f=0,R=0,L=0,D=0,V=0,F=0,W=0;b.sort(_u);for(let S=0,le=b.length;S<le;S++){const I=b[S],X=I.color,ee=I.intensity,$=I.distance;let ne=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===zt?ne=I.shadow.map.texture:ne=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)U+=X.r*ee,A+=X.g*ee,m+=X.b*ee;else if(I.isLightProbe){for(let z=0;z<9;z++)i.probe[z].addScaledVector(I.sh.coefficients[z],ee);W++}else if(I.isDirectionalLight){const z=n.get(I);if(z.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const Y=I.shadow,_e=t.get(I);_e.shadowIntensity=Y.intensity,_e.shadowBias=Y.bias,_e.shadowNormalBias=Y.normalBias,_e.shadowRadius=Y.radius,_e.shadowMapSize=Y.mapSize,i.directionalShadow[x]=_e,i.directionalShadowMap[x]=ne,i.directionalShadowMatrix[x]=I.shadow.matrix,R++}i.directional[x]=z,x++}else if(I.isSpotLight){const z=n.get(I);z.position.setFromMatrixPosition(I.matrixWorld),z.color.copy(X).multiplyScalar(ee),z.distance=$,z.coneCos=Math.cos(I.angle),z.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),z.decay=I.decay,i.spot[B]=z;const Y=I.shadow;if(I.map&&(i.spotLightMap[V]=I.map,V++,Y.updateMatrices(I),I.castShadow&&F++),i.spotLightMatrix[B]=Y.matrix,I.castShadow){const _e=t.get(I);_e.shadowIntensity=Y.intensity,_e.shadowBias=Y.bias,_e.shadowNormalBias=Y.normalBias,_e.shadowRadius=Y.radius,_e.shadowMapSize=Y.mapSize,i.spotShadow[B]=_e,i.spotShadowMap[B]=ne,D++}B++}else if(I.isRectAreaLight){const z=n.get(I);z.color.copy(X).multiplyScalar(ee),z.halfWidth.set(I.width*.5,0,0),z.halfHeight.set(0,I.height*.5,0),i.rectArea[d]=z,d++}else if(I.isPointLight){const z=n.get(I);if(z.color.copy(I.color).multiplyScalar(I.intensity),z.distance=I.distance,z.decay=I.decay,I.castShadow){const Y=I.shadow,_e=t.get(I);_e.shadowIntensity=Y.intensity,_e.shadowBias=Y.bias,_e.shadowNormalBias=Y.normalBias,_e.shadowRadius=Y.radius,_e.shadowMapSize=Y.mapSize,_e.shadowCameraNear=Y.camera.near,_e.shadowCameraFar=Y.camera.far,i.pointShadow[w]=_e,i.pointShadowMap[w]=ne,i.pointShadowMatrix[w]=I.shadow.matrix,L++}i.point[w]=z,w++}else if(I.isHemisphereLight){const z=n.get(I);z.skyColor.copy(I.color).multiplyScalar(ee),z.groundColor.copy(I.groundColor).multiplyScalar(ee),i.hemi[f]=z,f++}}d>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ee.LTC_FLOAT_1,i.rectAreaLTC2=Ee.LTC_FLOAT_2):(i.rectAreaLTC1=Ee.LTC_HALF_1,i.rectAreaLTC2=Ee.LTC_HALF_2)),i.ambient[0]=U,i.ambient[1]=A,i.ambient[2]=m;const h=i.hash;(h.directionalLength!==x||h.pointLength!==w||h.spotLength!==B||h.rectAreaLength!==d||h.hemiLength!==f||h.numDirectionalShadows!==R||h.numPointShadows!==L||h.numSpotShadows!==D||h.numSpotMaps!==V||h.numLightProbes!==W)&&(i.directional.length=x,i.spot.length=B,i.rectArea.length=d,i.point.length=w,i.hemi.length=f,i.directionalShadow.length=R,i.directionalShadowMap.length=R,i.pointShadow.length=L,i.pointShadowMap.length=L,i.spotShadow.length=D,i.spotShadowMap.length=D,i.directionalShadowMatrix.length=R,i.pointShadowMatrix.length=L,i.spotLightMatrix.length=D+V-F,i.spotLightMap.length=V,i.numSpotLightShadowsWithMaps=F,i.numLightProbes=W,h.directionalLength=x,h.pointLength=w,h.spotLength=B,h.rectAreaLength=d,h.hemiLength=f,h.numDirectionalShadows=R,h.numPointShadows=L,h.numSpotShadows=D,h.numSpotMaps=V,h.numLightProbes=W,i.version=mu++)}function N(b,U){let A=0,m=0,x=0,w=0,B=0;const d=U.matrixWorldInverse;for(let f=0,R=b.length;f<R;f++){const L=b[f];if(L.isDirectionalLight){const D=i.directional[A];D.direction.setFromMatrixPosition(L.matrixWorld),c.setFromMatrixPosition(L.target.matrixWorld),D.direction.sub(c),D.direction.transformDirection(d),A++}else if(L.isSpotLight){const D=i.spot[x];D.position.setFromMatrixPosition(L.matrixWorld),D.position.applyMatrix4(d),D.direction.setFromMatrixPosition(L.matrixWorld),c.setFromMatrixPosition(L.target.matrixWorld),D.direction.sub(c),D.direction.transformDirection(d),x++}else if(L.isRectAreaLight){const D=i.rectArea[w];D.position.setFromMatrixPosition(L.matrixWorld),D.position.applyMatrix4(d),p.identity(),s.copy(L.matrixWorld),s.premultiply(d),p.extractRotation(s),D.halfWidth.set(L.width*.5,0,0),D.halfHeight.set(0,L.height*.5,0),D.halfWidth.applyMatrix4(p),D.halfHeight.applyMatrix4(p),w++}else if(L.isPointLight){const D=i.point[m];D.position.setFromMatrixPosition(L.matrixWorld),D.position.applyMatrix4(d),m++}else if(L.isHemisphereLight){const D=i.hemi[B];D.direction.setFromMatrixPosition(L.matrixWorld),D.direction.transformDirection(d),B++}}}return{setup:M,setupView:N,state:i}}function Or(e){const n=new gu(e),t=[],i=[];function c(U){b.camera=U,t.length=0,i.length=0}function s(U){t.push(U)}function p(U){i.push(U)}function M(){n.setup(t)}function N(U){n.setupView(t,U)}const b={lightsArray:t,shadowsArray:i,camera:null,lights:n,transmissionRenderTarget:{}};return{init:c,state:b,setupLights:M,setupLightsView:N,pushLight:s,pushShadow:p}}function vu(e){let n=new WeakMap;function t(c,s=0){const p=n.get(c);let M;return p===void 0?(M=new Or(e),n.set(c,[M])):s>=p.length?(M=new Or(e),p.push(M)):M=p[s],M}function i(){n=new WeakMap}return{get:t,dispose:i}}const Su=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Eu=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,xu=[new Xe(1,0,0),new Xe(-1,0,0),new Xe(0,1,0),new Xe(0,-1,0),new Xe(0,0,1),new Xe(0,0,-1)],Mu=[new Xe(0,-1,0),new Xe(0,-1,0),new Xe(0,0,1),new Xe(0,0,-1),new Xe(0,-1,0),new Xe(0,-1,0)],Br=new en,Tn=new Xe,mi=new Xe;function Tu(e,n,t){let i=new Hr;const c=new Rt,s=new Rt,p=new xt,M=new ao,N=new oo,b={},U=t.maxTextureSize,A={[Ln]:Ct,[Ct]:Ln,[Kt]:Kt},m=new qt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Rt},radius:{value:4}},vertexShader:Su,fragmentShader:Eu}),x=m.clone();x.defines.HORIZONTAL_PASS=1;const w=new Nn;w.setAttribute("position",new wn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const B=new Yt(w,m),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Yn;let f=this.type;this.render=function(F,W,h){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||F.length===0)return;this.type===so&&(st("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=Yn);const S=e.getRenderTarget(),le=e.getActiveCubeFace(),I=e.getActiveMipmapLevel(),X=e.state;X.setBlending(Zt),X.buffers.depth.getReversed()===!0?X.buffers.color.setClear(0,0,0,0):X.buffers.color.setClear(1,1,1,1),X.buffers.depth.setTest(!0),X.setScissorTest(!1);const ee=f!==this.type;ee&&W.traverse(function($){$.material&&(Array.isArray($.material)?$.material.forEach(ne=>ne.needsUpdate=!0):$.material.needsUpdate=!0)});for(let $=0,ne=F.length;$<ne;$++){const z=F[$],Y=z.shadow;if(Y===void 0){st("WebGLShadowMap:",z,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;c.copy(Y.mapSize);const _e=Y.getFrameExtents();c.multiply(_e),s.copy(Y.mapSize),(c.x>U||c.y>U)&&(c.x>U&&(s.x=Math.floor(U/_e.x),c.x=s.x*_e.x,Y.mapSize.x=s.x),c.y>U&&(s.y=Math.floor(U/_e.y),c.y=s.y*_e.y,Y.mapSize.y=s.y));const he=e.state.buffers.depth.getReversed();if(Y.camera._reversedDepth=he,Y.map===null||ee===!0){if(Y.map!==null&&(Y.map.depthTexture!==null&&(Y.map.depthTexture.dispose(),Y.map.depthTexture=null),Y.map.dispose()),this.type===Rn){if(z.isPointLight){st("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Y.map=new Ot(c.x,c.y,{format:zt,type:bt,minFilter:Tt,magFilter:Tt,generateMipmaps:!1}),Y.map.texture.name=z.name+".shadowMap",Y.map.depthTexture=new Zn(c.x,c.y,Ft),Y.map.depthTexture.name=z.name+".shadowMapDepth",Y.map.depthTexture.format=mn,Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=on,Y.map.depthTexture.magFilter=on}else z.isPointLight?(Y.map=new da(c.x),Y.map.depthTexture=new lo(c.x,sn)):(Y.map=new Ot(c.x,c.y),Y.map.depthTexture=new Zn(c.x,c.y,sn)),Y.map.depthTexture.name=z.name+".shadowMap",Y.map.depthTexture.format=mn,this.type===Yn?(Y.map.depthTexture.compareFunction=he?Ti:Ai,Y.map.depthTexture.minFilter=Tt,Y.map.depthTexture.magFilter=Tt):(Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=on,Y.map.depthTexture.magFilter=on);Y.camera.updateProjectionMatrix()}const Ce=Y.map.isWebGLCubeRenderTarget?6:1;for(let Ne=0;Ne<Ce;Ne++){if(Y.map.isWebGLCubeRenderTarget)e.setRenderTarget(Y.map,Ne),e.clear();else{Ne===0&&(e.setRenderTarget(Y.map),e.clear());const Me=Y.getViewport(Ne);p.set(s.x*Me.x,s.y*Me.y,s.x*Me.z,s.y*Me.w),X.viewport(p)}if(z.isPointLight){const Me=Y.camera,He=Y.matrix,rt=z.distance||Me.far;rt!==Me.far&&(Me.far=rt,Me.updateProjectionMatrix()),Tn.setFromMatrixPosition(z.matrixWorld),Me.position.copy(Tn),mi.copy(Me.position),mi.add(xu[Ne]),Me.up.copy(Mu[Ne]),Me.lookAt(mi),Me.updateMatrixWorld(),He.makeTranslation(-Tn.x,-Tn.y,-Tn.z),Br.multiplyMatrices(Me.projectionMatrix,Me.matrixWorldInverse),Y._frustum.setFromProjectionMatrix(Br,Me.coordinateSystem,Me.reversedDepth)}else Y.updateMatrices(z);i=Y.getFrustum(),D(W,h,Y.camera,z,this.type)}Y.isPointLightShadow!==!0&&this.type===Rn&&R(Y,h),Y.needsUpdate=!1}f=this.type,d.needsUpdate=!1,e.setRenderTarget(S,le,I)};function R(F,W){const h=n.update(B);m.defines.VSM_SAMPLES!==F.blurSamples&&(m.defines.VSM_SAMPLES=F.blurSamples,x.defines.VSM_SAMPLES=F.blurSamples,m.needsUpdate=!0,x.needsUpdate=!0),F.mapPass===null&&(F.mapPass=new Ot(c.x,c.y,{format:zt,type:bt})),m.uniforms.shadow_pass.value=F.map.depthTexture,m.uniforms.resolution.value=F.mapSize,m.uniforms.radius.value=F.radius,e.setRenderTarget(F.mapPass),e.clear(),e.renderBufferDirect(W,null,h,m,B,null),x.uniforms.shadow_pass.value=F.mapPass.texture,x.uniforms.resolution.value=F.mapSize,x.uniforms.radius.value=F.radius,e.setRenderTarget(F.map),e.clear(),e.renderBufferDirect(W,null,h,x,B,null)}function L(F,W,h,S){let le=null;const I=h.isPointLight===!0?F.customDistanceMaterial:F.customDepthMaterial;if(I!==void 0)le=I;else if(le=h.isPointLight===!0?N:M,e.localClippingEnabled&&W.clipShadows===!0&&Array.isArray(W.clippingPlanes)&&W.clippingPlanes.length!==0||W.displacementMap&&W.displacementScale!==0||W.alphaMap&&W.alphaTest>0||W.map&&W.alphaTest>0||W.alphaToCoverage===!0){const X=le.uuid,ee=W.uuid;let $=b[X];$===void 0&&($={},b[X]=$);let ne=$[ee];ne===void 0&&(ne=le.clone(),$[ee]=ne,W.addEventListener("dispose",V)),le=ne}if(le.visible=W.visible,le.wireframe=W.wireframe,S===Rn?le.side=W.shadowSide!==null?W.shadowSide:W.side:le.side=W.shadowSide!==null?W.shadowSide:A[W.side],le.alphaMap=W.alphaMap,le.alphaTest=W.alphaToCoverage===!0?.5:W.alphaTest,le.map=W.map,le.clipShadows=W.clipShadows,le.clippingPlanes=W.clippingPlanes,le.clipIntersection=W.clipIntersection,le.displacementMap=W.displacementMap,le.displacementScale=W.displacementScale,le.displacementBias=W.displacementBias,le.wireframeLinewidth=W.wireframeLinewidth,le.linewidth=W.linewidth,h.isPointLight===!0&&le.isMeshDistanceMaterial===!0){const X=e.properties.get(le);X.light=h}return le}function D(F,W,h,S,le){if(F.visible===!1)return;if(F.layers.test(W.layers)&&(F.isMesh||F.isLine||F.isPoints)&&(F.castShadow||F.receiveShadow&&le===Rn)&&(!F.frustumCulled||i.intersectsObject(F))){F.modelViewMatrix.multiplyMatrices(h.matrixWorldInverse,F.matrixWorld);const ee=n.update(F),$=F.material;if(Array.isArray($)){const ne=ee.groups;for(let z=0,Y=ne.length;z<Y;z++){const _e=ne[z],he=$[_e.materialIndex];if(he&&he.visible){const Ce=L(F,he,S,le);F.onBeforeShadow(e,F,W,h,ee,Ce,_e),e.renderBufferDirect(h,null,ee,Ce,F,_e),F.onAfterShadow(e,F,W,h,ee,Ce,_e)}}}else if($.visible){const ne=L(F,$,S,le);F.onBeforeShadow(e,F,W,h,ee,ne,null),e.renderBufferDirect(h,null,ee,ne,F,null),F.onAfterShadow(e,F,W,h,ee,ne,null)}}const X=F.children;for(let ee=0,$=X.length;ee<$;ee++)D(X[ee],W,h,S,le)}function V(F){F.target.removeEventListener("dispose",V);for(const h in b){const S=b[h],le=F.target.uuid;le in S&&(S[le].dispose(),delete S[le])}}}function Au(e,n){function t(){let P=!1;const ge=new xt;let k=null;const Te=new xt(0,0,0,0);return{setMask:function(de){k!==de&&!P&&(e.colorMask(de,de,de,de),k=de)},setLocked:function(de){P=de},setClear:function(de,Q,be,ke,ot){ot===!0&&(de*=ke,Q*=ke,be*=ke),ge.set(de,Q,be,ke),Te.equals(ge)===!1&&(e.clearColor(de,Q,be,ke),Te.copy(ge))},reset:function(){P=!1,k=null,Te.set(-1,0,0,0)}}}function i(){let P=!1,ge=!1,k=null,Te=null,de=null;return{setReversed:function(Q){if(ge!==Q){const be=n.get("EXT_clip_control");Q?be.clipControlEXT(be.LOWER_LEFT_EXT,be.ZERO_TO_ONE_EXT):be.clipControlEXT(be.LOWER_LEFT_EXT,be.NEGATIVE_ONE_TO_ONE_EXT),ge=Q;const ke=de;de=null,this.setClear(ke)}},getReversed:function(){return ge},setTest:function(Q){Q?ue(e.DEPTH_TEST):pe(e.DEPTH_TEST)},setMask:function(Q){k!==Q&&!P&&(e.depthMask(Q),k=Q)},setFunc:function(Q){if(ge&&(Q=Go[Q]),Te!==Q){switch(Q){case Mo:e.depthFunc(e.NEVER);break;case xo:e.depthFunc(e.ALWAYS);break;case Eo:e.depthFunc(e.LESS);break;case Ui:e.depthFunc(e.LEQUAL);break;case So:e.depthFunc(e.EQUAL);break;case vo:e.depthFunc(e.GEQUAL);break;case go:e.depthFunc(e.GREATER);break;case _o:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}Te=Q}},setLocked:function(Q){P=Q},setClear:function(Q){de!==Q&&(de=Q,ge&&(Q=1-Q),e.clearDepth(Q))},reset:function(){P=!1,k=null,Te=null,de=null,ge=!1}}}function c(){let P=!1,ge=null,k=null,Te=null,de=null,Q=null,be=null,ke=null,ot=null;return{setTest:function(nt){P||(nt?ue(e.STENCIL_TEST):pe(e.STENCIL_TEST))},setMask:function(nt){ge!==nt&&!P&&(e.stencilMask(nt),ge=nt)},setFunc:function(nt,Lt,Dt){(k!==nt||Te!==Lt||de!==Dt)&&(e.stencilFunc(nt,Lt,Dt),k=nt,Te=Lt,de=Dt)},setOp:function(nt,Lt,Dt){(Q!==nt||be!==Lt||ke!==Dt)&&(e.stencilOp(nt,Lt,Dt),Q=nt,be=Lt,ke=Dt)},setLocked:function(nt){P=nt},setClear:function(nt){ot!==nt&&(e.clearStencil(nt),ot=nt)},reset:function(){P=!1,ge=null,k=null,Te=null,de=null,Q=null,be=null,ke=null,ot=null}}}const s=new t,p=new i,M=new c,N=new WeakMap,b=new WeakMap;let U={},A={},m=new WeakMap,x=[],w=null,B=!1,d=null,f=null,R=null,L=null,D=null,V=null,F=null,W=new ct(0,0,0),h=0,S=!1,le=null,I=null,X=null,ee=null,$=null;const ne=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let z=!1,Y=0;const _e=e.getParameter(e.VERSION);_e.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(_e)[1]),z=Y>=1):_e.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(_e)[1]),z=Y>=2);let he=null,Ce={};const Ne=e.getParameter(e.SCISSOR_BOX),Me=e.getParameter(e.VIEWPORT),He=new xt().fromArray(Ne),rt=new xt().fromArray(Me);function tt(P,ge,k,Te){const de=new Uint8Array(4),Q=e.createTexture();e.bindTexture(P,Q),e.texParameteri(P,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(P,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let be=0;be<k;be++)P===e.TEXTURE_3D||P===e.TEXTURE_2D_ARRAY?e.texImage3D(ge,0,e.RGBA,1,1,Te,0,e.RGBA,e.UNSIGNED_BYTE,de):e.texImage2D(ge+be,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,de);return Q}const q={};q[e.TEXTURE_2D]=tt(e.TEXTURE_2D,e.TEXTURE_2D,1),q[e.TEXTURE_CUBE_MAP]=tt(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),q[e.TEXTURE_2D_ARRAY]=tt(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),q[e.TEXTURE_3D]=tt(e.TEXTURE_3D,e.TEXTURE_3D,1,1),s.setClear(0,0,0,1),p.setClear(1),M.setClear(0),ue(e.DEPTH_TEST),p.setFunc(Ui),Ye(!1),pt(cr),ue(e.CULL_FACE),Je(Zt);function ue(P){U[P]!==!0&&(e.enable(P),U[P]=!0)}function pe(P){U[P]!==!1&&(e.disable(P),U[P]=!1)}function Ve(P,ge){return A[P]!==ge?(e.bindFramebuffer(P,ge),A[P]=ge,P===e.DRAW_FRAMEBUFFER&&(A[e.FRAMEBUFFER]=ge),P===e.FRAMEBUFFER&&(A[e.DRAW_FRAMEBUFFER]=ge),!0):!1}function ye(P,ge){let k=x,Te=!1;if(P){k=m.get(ge),k===void 0&&(k=[],m.set(ge,k));const de=P.textures;if(k.length!==de.length||k[0]!==e.COLOR_ATTACHMENT0){for(let Q=0,be=de.length;Q<be;Q++)k[Q]=e.COLOR_ATTACHMENT0+Q;k.length=de.length,Te=!0}}else k[0]!==e.BACK&&(k[0]=e.BACK,Te=!0);Te&&e.drawBuffers(k)}function Oe(P){return w!==P?(e.useProgram(P),w=P,!0):!1}const dt={[xn]:e.FUNC_ADD,[Na]:e.FUNC_SUBTRACT,[Ia]:e.FUNC_REVERSE_SUBTRACT};dt[Ho]=e.MIN,dt[Vo]=e.MAX;const Ke={[Za]:e.ZERO,[Ka]:e.ONE,[qa]:e.SRC_COLOR,[Ya]:e.SRC_ALPHA,[Xa]:e.SRC_ALPHA_SATURATE,[za]:e.DST_COLOR,[Wa]:e.DST_ALPHA,[ka]:e.ONE_MINUS_SRC_COLOR,[Va]:e.ONE_MINUS_SRC_ALPHA,[Ha]:e.ONE_MINUS_DST_COLOR,[Ga]:e.ONE_MINUS_DST_ALPHA,[Ba]:e.CONSTANT_COLOR,[Oa]:e.ONE_MINUS_CONSTANT_COLOR,[Fa]:e.CONSTANT_ALPHA,[ya]:e.ONE_MINUS_CONSTANT_ALPHA};function Je(P,ge,k,Te,de,Q,be,ke,ot,nt){if(P===Zt){B===!0&&(pe(e.BLEND),B=!1);return}if(B===!1&&(ue(e.BLEND),B=!0),P!==Ro){if(P!==d||nt!==S){if((f!==xn||D!==xn)&&(e.blendEquation(e.FUNC_ADD),f=xn,D=xn),nt)switch(P){case qn:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case dr:e.blendFunc(e.ONE,e.ONE);break;case ur:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case fr:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:ft("WebGLState: Invalid blending: ",P);break}else switch(P){case qn:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case dr:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case ur:ft("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case fr:ft("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ft("WebGLState: Invalid blending: ",P);break}R=null,L=null,V=null,F=null,W.set(0,0,0),h=0,d=P,S=nt}return}de=de||ge,Q=Q||k,be=be||Te,(ge!==f||de!==D)&&(e.blendEquationSeparate(dt[ge],dt[de]),f=ge,D=de),(k!==R||Te!==L||Q!==V||be!==F)&&(e.blendFuncSeparate(Ke[k],Ke[Te],Ke[Q],Ke[be]),R=k,L=Te,V=Q,F=be),(ke.equals(W)===!1||ot!==h)&&(e.blendColor(ke.r,ke.g,ke.b,ot),W.copy(ke),h=ot),d=P,S=!1}function it(P,ge){P.side===Kt?pe(e.CULL_FACE):ue(e.CULL_FACE);let k=P.side===Ct;ge&&(k=!k),Ye(k),P.blending===qn&&P.transparent===!1?Je(Zt):Je(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),p.setFunc(P.depthFunc),p.setTest(P.depthTest),p.setMask(P.depthWrite),s.setMask(P.colorWrite);const Te=P.stencilWrite;M.setTest(Te),Te&&(M.setMask(P.stencilWriteMask),M.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),M.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),ht(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?ue(e.SAMPLE_ALPHA_TO_COVERAGE):pe(e.SAMPLE_ALPHA_TO_COVERAGE)}function Ye(P){le!==P&&(P?e.frontFace(e.CW):e.frontFace(e.CCW),le=P)}function pt(P){P!==To?(ue(e.CULL_FACE),P!==I&&(P===cr?e.cullFace(e.BACK):P===Ao?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):pe(e.CULL_FACE),I=P}function C(P){P!==X&&(z&&e.lineWidth(P),X=P)}function ht(P,ge,k){P?(ue(e.POLYGON_OFFSET_FILL),(ee!==ge||$!==k)&&(ee=ge,$=k,p.getReversed()&&(ge=-ge),e.polygonOffset(ge,k))):pe(e.POLYGON_OFFSET_FILL)}function Qe(P){P?ue(e.SCISSOR_TEST):pe(e.SCISSOR_TEST)}function at(P){P===void 0&&(P=e.TEXTURE0+ne-1),he!==P&&(e.activeTexture(P),he=P)}function Pe(P,ge,k){k===void 0&&(he===null?k=e.TEXTURE0+ne-1:k=he);let Te=Ce[k];Te===void 0&&(Te={type:void 0,texture:void 0},Ce[k]=Te),(Te.type!==P||Te.texture!==ge)&&(he!==k&&(e.activeTexture(k),he=k),e.bindTexture(P,ge||q[P]),Te.type=P,Te.texture=ge)}function _(){const P=Ce[he];P!==void 0&&P.type!==void 0&&(e.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function o(){try{e.compressedTexImage2D(...arguments)}catch(P){ft("WebGLState:",P)}}function y(){try{e.compressedTexImage3D(...arguments)}catch(P){ft("WebGLState:",P)}}function te(){try{e.texSubImage2D(...arguments)}catch(P){ft("WebGLState:",P)}}function ae(){try{e.texSubImage3D(...arguments)}catch(P){ft("WebGLState:",P)}}function J(){try{e.compressedTexSubImage2D(...arguments)}catch(P){ft("WebGLState:",P)}}function Ae(){try{e.compressedTexSubImage3D(...arguments)}catch(P){ft("WebGLState:",P)}}function me(){try{e.texStorage2D(...arguments)}catch(P){ft("WebGLState:",P)}}function Ie(){try{e.texStorage3D(...arguments)}catch(P){ft("WebGLState:",P)}}function Be(){try{e.texImage2D(...arguments)}catch(P){ft("WebGLState:",P)}}function fe(){try{e.texImage3D(...arguments)}catch(P){ft("WebGLState:",P)}}function ce(P){He.equals(P)===!1&&(e.scissor(P.x,P.y,P.z,P.w),He.copy(P))}function xe(P){rt.equals(P)===!1&&(e.viewport(P.x,P.y,P.z,P.w),rt.copy(P))}function Re(P,ge){let k=b.get(ge);k===void 0&&(k=new WeakMap,b.set(ge,k));let Te=k.get(P);Te===void 0&&(Te=e.getUniformBlockIndex(ge,P.name),k.set(P,Te))}function Se(P,ge){const Te=b.get(ge).get(P);N.get(ge)!==Te&&(e.uniformBlockBinding(ge,Te,P.__bindingPointIndex),N.set(ge,Te))}function Fe(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),p.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),U={},he=null,Ce={},A={},m=new WeakMap,x=[],w=null,B=!1,d=null,f=null,R=null,L=null,D=null,V=null,F=null,W=new ct(0,0,0),h=0,S=!1,le=null,I=null,X=null,ee=null,$=null,He.set(0,0,e.canvas.width,e.canvas.height),rt.set(0,0,e.canvas.width,e.canvas.height),s.reset(),p.reset(),M.reset()}return{buffers:{color:s,depth:p,stencil:M},enable:ue,disable:pe,bindFramebuffer:Ve,drawBuffers:ye,useProgram:Oe,setBlending:Je,setMaterial:it,setFlipSided:Ye,setCullFace:pt,setLineWidth:C,setPolygonOffset:ht,setScissorTest:Qe,activeTexture:at,bindTexture:Pe,unbindTexture:_,compressedTexImage2D:o,compressedTexImage3D:y,texImage2D:Be,texImage3D:fe,updateUBOMapping:Re,uniformBlockBinding:Se,texStorage2D:me,texStorage3D:Ie,texSubImage2D:te,texSubImage3D:ae,compressedTexSubImage2D:J,compressedTexSubImage3D:Ae,scissor:ce,viewport:xe,reset:Fe}}function Ru(e,n,t,i,c,s,p){const M=n.has("WEBGL_multisampled_render_to_texture")?n.get("WEBGL_multisampled_render_to_texture"):null,N=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),b=new Rt,U=new WeakMap;let A;const m=new WeakMap;let x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function w(_,o){return x?new OffscreenCanvas(_,o):No("canvas")}function B(_,o,y){let te=1;const ae=Pe(_);if((ae.width>y||ae.height>y)&&(te=y/Math.max(ae.width,ae.height)),te<1)if(typeof HTMLImageElement<"u"&&_ instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&_ instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&_ instanceof ImageBitmap||typeof VideoFrame<"u"&&_ instanceof VideoFrame){const J=Math.floor(te*ae.width),Ae=Math.floor(te*ae.height);A===void 0&&(A=w(J,Ae));const me=o?w(J,Ae):A;return me.width=J,me.height=Ae,me.getContext("2d").drawImage(_,0,0,J,Ae),st("WebGLRenderer: Texture has been resized from ("+ae.width+"x"+ae.height+") to ("+J+"x"+Ae+")."),me}else return"data"in _&&st("WebGLRenderer: Image in DataTexture is too big ("+ae.width+"x"+ae.height+")."),_;return _}function d(_){return _.generateMipmaps}function f(_){e.generateMipmap(_)}function R(_){return _.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:_.isWebGL3DRenderTarget?e.TEXTURE_3D:_.isWebGLArrayRenderTarget||_.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function L(_,o,y,te,ae=!1){if(_!==null){if(e[_]!==void 0)return e[_];st("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+_+"'")}let J=o;if(o===e.RED&&(y===e.FLOAT&&(J=e.R32F),y===e.HALF_FLOAT&&(J=e.R16F),y===e.UNSIGNED_BYTE&&(J=e.R8)),o===e.RED_INTEGER&&(y===e.UNSIGNED_BYTE&&(J=e.R8UI),y===e.UNSIGNED_SHORT&&(J=e.R16UI),y===e.UNSIGNED_INT&&(J=e.R32UI),y===e.BYTE&&(J=e.R8I),y===e.SHORT&&(J=e.R16I),y===e.INT&&(J=e.R32I)),o===e.RG&&(y===e.FLOAT&&(J=e.RG32F),y===e.HALF_FLOAT&&(J=e.RG16F),y===e.UNSIGNED_BYTE&&(J=e.RG8)),o===e.RG_INTEGER&&(y===e.UNSIGNED_BYTE&&(J=e.RG8UI),y===e.UNSIGNED_SHORT&&(J=e.RG16UI),y===e.UNSIGNED_INT&&(J=e.RG32UI),y===e.BYTE&&(J=e.RG8I),y===e.SHORT&&(J=e.RG16I),y===e.INT&&(J=e.RG32I)),o===e.RGB_INTEGER&&(y===e.UNSIGNED_BYTE&&(J=e.RGB8UI),y===e.UNSIGNED_SHORT&&(J=e.RGB16UI),y===e.UNSIGNED_INT&&(J=e.RGB32UI),y===e.BYTE&&(J=e.RGB8I),y===e.SHORT&&(J=e.RGB16I),y===e.INT&&(J=e.RGB32I)),o===e.RGBA_INTEGER&&(y===e.UNSIGNED_BYTE&&(J=e.RGBA8UI),y===e.UNSIGNED_SHORT&&(J=e.RGBA16UI),y===e.UNSIGNED_INT&&(J=e.RGBA32UI),y===e.BYTE&&(J=e.RGBA8I),y===e.SHORT&&(J=e.RGBA16I),y===e.INT&&(J=e.RGBA32I)),o===e.RGB&&(y===e.UNSIGNED_INT_5_9_9_9_REV&&(J=e.RGB9_E5),y===e.UNSIGNED_INT_10F_11F_11F_REV&&(J=e.R11F_G11F_B10F)),o===e.RGBA){const Ae=ae?fa:_t.getTransfer(te);y===e.FLOAT&&(J=e.RGBA32F),y===e.HALF_FLOAT&&(J=e.RGBA16F),y===e.UNSIGNED_BYTE&&(J=Ae===lt?e.SRGB8_ALPHA8:e.RGBA8),y===e.UNSIGNED_SHORT_4_4_4_4&&(J=e.RGBA4),y===e.UNSIGNED_SHORT_5_5_5_1&&(J=e.RGB5_A1)}return(J===e.R16F||J===e.R32F||J===e.RG16F||J===e.RG32F||J===e.RGBA16F||J===e.RGBA32F)&&n.get("EXT_color_buffer_float"),J}function D(_,o){let y;return _?o===null||o===sn||o===Dn?y=e.DEPTH24_STENCIL8:o===Ft?y=e.DEPTH32F_STENCIL8:o===$n&&(y=e.DEPTH24_STENCIL8,st("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):o===null||o===sn||o===Dn?y=e.DEPTH_COMPONENT24:o===Ft?y=e.DEPTH_COMPONENT32F:o===$n&&(y=e.DEPTH_COMPONENT16),y}function V(_,o){return d(_)===!0||_.isFramebufferTexture&&_.minFilter!==on&&_.minFilter!==Tt?Math.log2(Math.max(o.width,o.height))+1:_.mipmaps!==void 0&&_.mipmaps.length>0?_.mipmaps.length:_.isCompressedTexture&&Array.isArray(_.image)?o.mipmaps.length:1}function F(_){const o=_.target;o.removeEventListener("dispose",F),h(o),o.isVideoTexture&&U.delete(o)}function W(_){const o=_.target;o.removeEventListener("dispose",W),le(o)}function h(_){const o=i.get(_);if(o.__webglInit===void 0)return;const y=_.source,te=m.get(y);if(te){const ae=te[o.__cacheKey];ae.usedTimes--,ae.usedTimes===0&&S(_),Object.keys(te).length===0&&m.delete(y)}i.remove(_)}function S(_){const o=i.get(_);e.deleteTexture(o.__webglTexture);const y=_.source,te=m.get(y);delete te[o.__cacheKey],p.memory.textures--}function le(_){const o=i.get(_);if(_.depthTexture&&(_.depthTexture.dispose(),i.remove(_.depthTexture)),_.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(o.__webglFramebuffer[te]))for(let ae=0;ae<o.__webglFramebuffer[te].length;ae++)e.deleteFramebuffer(o.__webglFramebuffer[te][ae]);else e.deleteFramebuffer(o.__webglFramebuffer[te]);o.__webglDepthbuffer&&e.deleteRenderbuffer(o.__webglDepthbuffer[te])}else{if(Array.isArray(o.__webglFramebuffer))for(let te=0;te<o.__webglFramebuffer.length;te++)e.deleteFramebuffer(o.__webglFramebuffer[te]);else e.deleteFramebuffer(o.__webglFramebuffer);if(o.__webglDepthbuffer&&e.deleteRenderbuffer(o.__webglDepthbuffer),o.__webglMultisampledFramebuffer&&e.deleteFramebuffer(o.__webglMultisampledFramebuffer),o.__webglColorRenderbuffer)for(let te=0;te<o.__webglColorRenderbuffer.length;te++)o.__webglColorRenderbuffer[te]&&e.deleteRenderbuffer(o.__webglColorRenderbuffer[te]);o.__webglDepthRenderbuffer&&e.deleteRenderbuffer(o.__webglDepthRenderbuffer)}const y=_.textures;for(let te=0,ae=y.length;te<ae;te++){const J=i.get(y[te]);J.__webglTexture&&(e.deleteTexture(J.__webglTexture),p.memory.textures--),i.remove(y[te])}i.remove(_)}let I=0;function X(){I=0}function ee(){const _=I;return _>=c.maxTextures&&st("WebGLTextures: Trying to use "+_+" texture units while this GPU supports only "+c.maxTextures),I+=1,_}function $(_){const o=[];return o.push(_.wrapS),o.push(_.wrapT),o.push(_.wrapR||0),o.push(_.magFilter),o.push(_.minFilter),o.push(_.anisotropy),o.push(_.internalFormat),o.push(_.format),o.push(_.type),o.push(_.generateMipmaps),o.push(_.premultiplyAlpha),o.push(_.flipY),o.push(_.unpackAlignment),o.push(_.colorSpace),o.join()}function ne(_,o){const y=i.get(_);if(_.isVideoTexture&&Qe(_),_.isRenderTargetTexture===!1&&_.isExternalTexture!==!0&&_.version>0&&y.__version!==_.version){const te=_.image;if(te===null)st("WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)st("WebGLRenderer: Texture marked for update but image is incomplete");else{q(y,_,o);return}}else _.isExternalTexture&&(y.__webglTexture=_.sourceTexture?_.sourceTexture:null);t.bindTexture(e.TEXTURE_2D,y.__webglTexture,e.TEXTURE0+o)}function z(_,o){const y=i.get(_);if(_.isRenderTargetTexture===!1&&_.version>0&&y.__version!==_.version){q(y,_,o);return}else _.isExternalTexture&&(y.__webglTexture=_.sourceTexture?_.sourceTexture:null);t.bindTexture(e.TEXTURE_2D_ARRAY,y.__webglTexture,e.TEXTURE0+o)}function Y(_,o){const y=i.get(_);if(_.isRenderTargetTexture===!1&&_.version>0&&y.__version!==_.version){q(y,_,o);return}t.bindTexture(e.TEXTURE_3D,y.__webglTexture,e.TEXTURE0+o)}function _e(_,o){const y=i.get(_);if(_.isCubeDepthTexture!==!0&&_.version>0&&y.__version!==_.version){ue(y,_,o);return}t.bindTexture(e.TEXTURE_CUBE_MAP,y.__webglTexture,e.TEXTURE0+o)}const he={[Qa]:e.REPEAT,[vi]:e.CLAMP_TO_EDGE,[$a]:e.MIRRORED_REPEAT},Ce={[on]:e.NEAREST,[Ja]:e.NEAREST_MIPMAP_NEAREST,[kn]:e.NEAREST_MIPMAP_LINEAR,[Tt]:e.LINEAR,[ii]:e.LINEAR_MIPMAP_NEAREST,[dn]:e.LINEAR_MIPMAP_LINEAR},Ne={[ro]:e.NEVER,[io]:e.ALWAYS,[no]:e.LESS,[Ai]:e.LEQUAL,[to]:e.EQUAL,[Ti]:e.GEQUAL,[eo]:e.GREATER,[ja]:e.NOTEQUAL};function Me(_,o){if(o.type===Ft&&n.has("OES_texture_float_linear")===!1&&(o.magFilter===Tt||o.magFilter===ii||o.magFilter===kn||o.magFilter===dn||o.minFilter===Tt||o.minFilter===ii||o.minFilter===kn||o.minFilter===dn)&&st("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(_,e.TEXTURE_WRAP_S,he[o.wrapS]),e.texParameteri(_,e.TEXTURE_WRAP_T,he[o.wrapT]),(_===e.TEXTURE_3D||_===e.TEXTURE_2D_ARRAY)&&e.texParameteri(_,e.TEXTURE_WRAP_R,he[o.wrapR]),e.texParameteri(_,e.TEXTURE_MAG_FILTER,Ce[o.magFilter]),e.texParameteri(_,e.TEXTURE_MIN_FILTER,Ce[o.minFilter]),o.compareFunction&&(e.texParameteri(_,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(_,e.TEXTURE_COMPARE_FUNC,Ne[o.compareFunction])),n.has("EXT_texture_filter_anisotropic")===!0){if(o.magFilter===on||o.minFilter!==kn&&o.minFilter!==dn||o.type===Ft&&n.has("OES_texture_float_linear")===!1)return;if(o.anisotropy>1||i.get(o).__currentAnisotropy){const y=n.get("EXT_texture_filter_anisotropic");e.texParameterf(_,y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(o.anisotropy,c.getMaxAnisotropy())),i.get(o).__currentAnisotropy=o.anisotropy}}}function He(_,o){let y=!1;_.__webglInit===void 0&&(_.__webglInit=!0,o.addEventListener("dispose",F));const te=o.source;let ae=m.get(te);ae===void 0&&(ae={},m.set(te,ae));const J=$(o);if(J!==_.__cacheKey){ae[J]===void 0&&(ae[J]={texture:e.createTexture(),usedTimes:0},p.memory.textures++,y=!0),ae[J].usedTimes++;const Ae=ae[_.__cacheKey];Ae!==void 0&&(ae[_.__cacheKey].usedTimes--,Ae.usedTimes===0&&S(o)),_.__cacheKey=J,_.__webglTexture=ae[J].texture}return y}function rt(_,o,y){return Math.floor(Math.floor(_/y)/o)}function tt(_,o,y,te){const J=_.updateRanges;if(J.length===0)t.texSubImage2D(e.TEXTURE_2D,0,0,0,o.width,o.height,y,te,o.data);else{J.sort((fe,ce)=>fe.start-ce.start);let Ae=0;for(let fe=1;fe<J.length;fe++){const ce=J[Ae],xe=J[fe],Re=ce.start+ce.count,Se=rt(xe.start,o.width,4),Fe=rt(ce.start,o.width,4);xe.start<=Re+1&&Se===Fe&&rt(xe.start+xe.count-1,o.width,4)===Se?ce.count=Math.max(ce.count,xe.start+xe.count-ce.start):(++Ae,J[Ae]=xe)}J.length=Ae+1;const me=e.getParameter(e.UNPACK_ROW_LENGTH),Ie=e.getParameter(e.UNPACK_SKIP_PIXELS),Be=e.getParameter(e.UNPACK_SKIP_ROWS);e.pixelStorei(e.UNPACK_ROW_LENGTH,o.width);for(let fe=0,ce=J.length;fe<ce;fe++){const xe=J[fe],Re=Math.floor(xe.start/4),Se=Math.ceil(xe.count/4),Fe=Re%o.width,P=Math.floor(Re/o.width),ge=Se,k=1;e.pixelStorei(e.UNPACK_SKIP_PIXELS,Fe),e.pixelStorei(e.UNPACK_SKIP_ROWS,P),t.texSubImage2D(e.TEXTURE_2D,0,Fe,P,ge,k,y,te,o.data)}_.clearUpdateRanges(),e.pixelStorei(e.UNPACK_ROW_LENGTH,me),e.pixelStorei(e.UNPACK_SKIP_PIXELS,Ie),e.pixelStorei(e.UNPACK_SKIP_ROWS,Be)}}function q(_,o,y){let te=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(te=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(te=e.TEXTURE_3D);const ae=He(_,o),J=o.source;t.bindTexture(te,_.__webglTexture,e.TEXTURE0+y);const Ae=i.get(J);if(J.version!==Ae.__version||ae===!0){t.activeTexture(e.TEXTURE0+y);const me=_t.getPrimaries(_t.workingColorSpace),Ie=o.colorSpace===un?null:_t.getPrimaries(o.colorSpace),Be=o.colorSpace===un||me===Ie?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Be);let fe=B(o.image,!1,c.maxTextureSize);fe=at(o,fe);const ce=s.convert(o.format,o.colorSpace),xe=s.convert(o.type);let Re=L(o.internalFormat,ce,xe,o.colorSpace,o.isVideoTexture);Me(te,o);let Se;const Fe=o.mipmaps,P=o.isVideoTexture!==!0,ge=Ae.__version===void 0||ae===!0,k=J.dataReady,Te=V(o,fe);if(o.isDepthTexture)Re=D(o.format===pn,o.type),ge&&(P?t.texStorage2D(e.TEXTURE_2D,1,Re,fe.width,fe.height):t.texImage2D(e.TEXTURE_2D,0,Re,fe.width,fe.height,0,ce,xe,null));else if(o.isDataTexture)if(Fe.length>0){P&&ge&&t.texStorage2D(e.TEXTURE_2D,Te,Re,Fe[0].width,Fe[0].height);for(let de=0,Q=Fe.length;de<Q;de++)Se=Fe[de],P?k&&t.texSubImage2D(e.TEXTURE_2D,de,0,0,Se.width,Se.height,ce,xe,Se.data):t.texImage2D(e.TEXTURE_2D,de,Re,Se.width,Se.height,0,ce,xe,Se.data);o.generateMipmaps=!1}else P?(ge&&t.texStorage2D(e.TEXTURE_2D,Te,Re,fe.width,fe.height),k&&tt(o,fe,ce,xe)):t.texImage2D(e.TEXTURE_2D,0,Re,fe.width,fe.height,0,ce,xe,fe.data);else if(o.isCompressedTexture)if(o.isCompressedArrayTexture){P&&ge&&t.texStorage3D(e.TEXTURE_2D_ARRAY,Te,Re,Fe[0].width,Fe[0].height,fe.depth);for(let de=0,Q=Fe.length;de<Q;de++)if(Se=Fe[de],o.format!==Mt)if(ce!==null)if(P){if(k)if(o.layerUpdates.size>0){const be=pr(Se.width,Se.height,o.format,o.type);for(const ke of o.layerUpdates){const ot=Se.data.subarray(ke*be/Se.data.BYTES_PER_ELEMENT,(ke+1)*be/Se.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,de,0,0,ke,Se.width,Se.height,1,ce,ot)}o.clearLayerUpdates()}else t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,de,0,0,0,Se.width,Se.height,fe.depth,ce,Se.data)}else t.compressedTexImage3D(e.TEXTURE_2D_ARRAY,de,Re,Se.width,Se.height,fe.depth,0,Se.data,0,0);else st("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else P?k&&t.texSubImage3D(e.TEXTURE_2D_ARRAY,de,0,0,0,Se.width,Se.height,fe.depth,ce,xe,Se.data):t.texImage3D(e.TEXTURE_2D_ARRAY,de,Re,Se.width,Se.height,fe.depth,0,ce,xe,Se.data)}else{P&&ge&&t.texStorage2D(e.TEXTURE_2D,Te,Re,Fe[0].width,Fe[0].height);for(let de=0,Q=Fe.length;de<Q;de++)Se=Fe[de],o.format!==Mt?ce!==null?P?k&&t.compressedTexSubImage2D(e.TEXTURE_2D,de,0,0,Se.width,Se.height,ce,Se.data):t.compressedTexImage2D(e.TEXTURE_2D,de,Re,Se.width,Se.height,0,Se.data):st("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):P?k&&t.texSubImage2D(e.TEXTURE_2D,de,0,0,Se.width,Se.height,ce,xe,Se.data):t.texImage2D(e.TEXTURE_2D,de,Re,Se.width,Se.height,0,ce,xe,Se.data)}else if(o.isDataArrayTexture)if(P){if(ge&&t.texStorage3D(e.TEXTURE_2D_ARRAY,Te,Re,fe.width,fe.height,fe.depth),k)if(o.layerUpdates.size>0){const de=pr(fe.width,fe.height,o.format,o.type);for(const Q of o.layerUpdates){const be=fe.data.subarray(Q*de/fe.data.BYTES_PER_ELEMENT,(Q+1)*de/fe.data.BYTES_PER_ELEMENT);t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,Q,fe.width,fe.height,1,ce,xe,be)}o.clearLayerUpdates()}else t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,fe.width,fe.height,fe.depth,ce,xe,fe.data)}else t.texImage3D(e.TEXTURE_2D_ARRAY,0,Re,fe.width,fe.height,fe.depth,0,ce,xe,fe.data);else if(o.isData3DTexture)P?(ge&&t.texStorage3D(e.TEXTURE_3D,Te,Re,fe.width,fe.height,fe.depth),k&&t.texSubImage3D(e.TEXTURE_3D,0,0,0,0,fe.width,fe.height,fe.depth,ce,xe,fe.data)):t.texImage3D(e.TEXTURE_3D,0,Re,fe.width,fe.height,fe.depth,0,ce,xe,fe.data);else if(o.isFramebufferTexture){if(ge)if(P)t.texStorage2D(e.TEXTURE_2D,Te,Re,fe.width,fe.height);else{let de=fe.width,Q=fe.height;for(let be=0;be<Te;be++)t.texImage2D(e.TEXTURE_2D,be,Re,de,Q,0,ce,xe,null),de>>=1,Q>>=1}}else if(Fe.length>0){if(P&&ge){const de=Pe(Fe[0]);t.texStorage2D(e.TEXTURE_2D,Te,Re,de.width,de.height)}for(let de=0,Q=Fe.length;de<Q;de++)Se=Fe[de],P?k&&t.texSubImage2D(e.TEXTURE_2D,de,0,0,ce,xe,Se):t.texImage2D(e.TEXTURE_2D,de,Re,ce,xe,Se);o.generateMipmaps=!1}else if(P){if(ge){const de=Pe(fe);t.texStorage2D(e.TEXTURE_2D,Te,Re,de.width,de.height)}k&&t.texSubImage2D(e.TEXTURE_2D,0,0,0,ce,xe,fe)}else t.texImage2D(e.TEXTURE_2D,0,Re,ce,xe,fe);d(o)&&f(te),Ae.__version=J.version,o.onUpdate&&o.onUpdate(o)}_.__version=o.version}function ue(_,o,y){if(o.image.length!==6)return;const te=He(_,o),ae=o.source;t.bindTexture(e.TEXTURE_CUBE_MAP,_.__webglTexture,e.TEXTURE0+y);const J=i.get(ae);if(ae.version!==J.__version||te===!0){t.activeTexture(e.TEXTURE0+y);const Ae=_t.getPrimaries(_t.workingColorSpace),me=o.colorSpace===un?null:_t.getPrimaries(o.colorSpace),Ie=o.colorSpace===un||Ae===me?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie);const Be=o.isCompressedTexture||o.image[0].isCompressedTexture,fe=o.image[0]&&o.image[0].isDataTexture,ce=[];for(let Q=0;Q<6;Q++)!Be&&!fe?ce[Q]=B(o.image[Q],!0,c.maxCubemapSize):ce[Q]=fe?o.image[Q].image:o.image[Q],ce[Q]=at(o,ce[Q]);const xe=ce[0],Re=s.convert(o.format,o.colorSpace),Se=s.convert(o.type),Fe=L(o.internalFormat,Re,Se,o.colorSpace),P=o.isVideoTexture!==!0,ge=J.__version===void 0||te===!0,k=ae.dataReady;let Te=V(o,xe);Me(e.TEXTURE_CUBE_MAP,o);let de;if(Be){P&&ge&&t.texStorage2D(e.TEXTURE_CUBE_MAP,Te,Fe,xe.width,xe.height);for(let Q=0;Q<6;Q++){de=ce[Q].mipmaps;for(let be=0;be<de.length;be++){const ke=de[be];o.format!==Mt?Re!==null?P?k&&t.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Q,be,0,0,ke.width,ke.height,Re,ke.data):t.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Q,be,Fe,ke.width,ke.height,0,ke.data):st("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):P?k&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Q,be,0,0,ke.width,ke.height,Re,Se,ke.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Q,be,Fe,ke.width,ke.height,0,Re,Se,ke.data)}}}else{if(de=o.mipmaps,P&&ge){de.length>0&&Te++;const Q=Pe(ce[0]);t.texStorage2D(e.TEXTURE_CUBE_MAP,Te,Fe,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(fe){P?k&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,ce[Q].width,ce[Q].height,Re,Se,ce[Q].data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Fe,ce[Q].width,ce[Q].height,0,Re,Se,ce[Q].data);for(let be=0;be<de.length;be++){const ot=de[be].image[Q].image;P?k&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Q,be+1,0,0,ot.width,ot.height,Re,Se,ot.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Q,be+1,Fe,ot.width,ot.height,0,Re,Se,ot.data)}}else{P?k&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Re,Se,ce[Q]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Fe,Re,Se,ce[Q]);for(let be=0;be<de.length;be++){const ke=de[be];P?k&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Q,be+1,0,0,Re,Se,ke.image[Q]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Q,be+1,Fe,Re,Se,ke.image[Q])}}}d(o)&&f(e.TEXTURE_CUBE_MAP),J.__version=ae.version,o.onUpdate&&o.onUpdate(o)}_.__version=o.version}function pe(_,o,y,te,ae,J){const Ae=s.convert(y.format,y.colorSpace),me=s.convert(y.type),Ie=L(y.internalFormat,Ae,me,y.colorSpace),Be=i.get(o),fe=i.get(y);if(fe.__renderTarget=o,!Be.__hasExternalTextures){const ce=Math.max(1,o.width>>J),xe=Math.max(1,o.height>>J);ae===e.TEXTURE_3D||ae===e.TEXTURE_2D_ARRAY?t.texImage3D(ae,J,Ie,ce,xe,o.depth,0,Ae,me,null):t.texImage2D(ae,J,Ie,ce,xe,0,Ae,me,null)}t.bindFramebuffer(e.FRAMEBUFFER,_),ht(o)?M.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,te,ae,fe.__webglTexture,0,C(o)):(ae===e.TEXTURE_2D||ae>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&ae<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,te,ae,fe.__webglTexture,J),t.bindFramebuffer(e.FRAMEBUFFER,null)}function Ve(_,o,y){if(e.bindRenderbuffer(e.RENDERBUFFER,_),o.depthBuffer){const te=o.depthTexture,ae=te&&te.isDepthTexture?te.type:null,J=D(o.stencilBuffer,ae),Ae=o.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;ht(o)?M.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,C(o),J,o.width,o.height):y?e.renderbufferStorageMultisample(e.RENDERBUFFER,C(o),J,o.width,o.height):e.renderbufferStorage(e.RENDERBUFFER,J,o.width,o.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,Ae,e.RENDERBUFFER,_)}else{const te=o.textures;for(let ae=0;ae<te.length;ae++){const J=te[ae],Ae=s.convert(J.format,J.colorSpace),me=s.convert(J.type),Ie=L(J.internalFormat,Ae,me,J.colorSpace);ht(o)?M.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,C(o),Ie,o.width,o.height):y?e.renderbufferStorageMultisample(e.RENDERBUFFER,C(o),Ie,o.width,o.height):e.renderbufferStorage(e.RENDERBUFFER,Ie,o.width,o.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ye(_,o,y){const te=o.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(e.FRAMEBUFFER,_),!(o.depthTexture&&o.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ae=i.get(o.depthTexture);if(ae.__renderTarget=o,(!ae.__webglTexture||o.depthTexture.image.width!==o.width||o.depthTexture.image.height!==o.height)&&(o.depthTexture.image.width=o.width,o.depthTexture.image.height=o.height,o.depthTexture.needsUpdate=!0),te){if(ae.__webglInit===void 0&&(ae.__webglInit=!0,o.depthTexture.addEventListener("dispose",F)),ae.__webglTexture===void 0){ae.__webglTexture=e.createTexture(),t.bindTexture(e.TEXTURE_CUBE_MAP,ae.__webglTexture),Me(e.TEXTURE_CUBE_MAP,o.depthTexture);const Be=s.convert(o.depthTexture.format),fe=s.convert(o.depthTexture.type);let ce;o.depthTexture.format===mn?ce=e.DEPTH_COMPONENT24:o.depthTexture.format===pn&&(ce=e.DEPTH24_STENCIL8);for(let xe=0;xe<6;xe++)e.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,ce,o.width,o.height,0,Be,fe,null)}}else ne(o.depthTexture,0);const J=ae.__webglTexture,Ae=C(o),me=te?e.TEXTURE_CUBE_MAP_POSITIVE_X+y:e.TEXTURE_2D,Ie=o.depthTexture.format===pn?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(o.depthTexture.format===mn)ht(o)?M.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Ie,me,J,0,Ae):e.framebufferTexture2D(e.FRAMEBUFFER,Ie,me,J,0);else if(o.depthTexture.format===pn)ht(o)?M.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Ie,me,J,0,Ae):e.framebufferTexture2D(e.FRAMEBUFFER,Ie,me,J,0);else throw new Error("Unknown depthTexture format")}function Oe(_){const o=i.get(_),y=_.isWebGLCubeRenderTarget===!0;if(o.__boundDepthTexture!==_.depthTexture){const te=_.depthTexture;if(o.__depthDisposeCallback&&o.__depthDisposeCallback(),te){const ae=()=>{delete o.__boundDepthTexture,delete o.__depthDisposeCallback,te.removeEventListener("dispose",ae)};te.addEventListener("dispose",ae),o.__depthDisposeCallback=ae}o.__boundDepthTexture=te}if(_.depthTexture&&!o.__autoAllocateDepthBuffer)if(y)for(let te=0;te<6;te++)ye(o.__webglFramebuffer[te],_,te);else{const te=_.texture.mipmaps;te&&te.length>0?ye(o.__webglFramebuffer[0],_,0):ye(o.__webglFramebuffer,_,0)}else if(y){o.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(t.bindFramebuffer(e.FRAMEBUFFER,o.__webglFramebuffer[te]),o.__webglDepthbuffer[te]===void 0)o.__webglDepthbuffer[te]=e.createRenderbuffer(),Ve(o.__webglDepthbuffer[te],_,!1);else{const ae=_.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,J=o.__webglDepthbuffer[te];e.bindRenderbuffer(e.RENDERBUFFER,J),e.framebufferRenderbuffer(e.FRAMEBUFFER,ae,e.RENDERBUFFER,J)}}else{const te=_.texture.mipmaps;if(te&&te.length>0?t.bindFramebuffer(e.FRAMEBUFFER,o.__webglFramebuffer[0]):t.bindFramebuffer(e.FRAMEBUFFER,o.__webglFramebuffer),o.__webglDepthbuffer===void 0)o.__webglDepthbuffer=e.createRenderbuffer(),Ve(o.__webglDepthbuffer,_,!1);else{const ae=_.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,J=o.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,J),e.framebufferRenderbuffer(e.FRAMEBUFFER,ae,e.RENDERBUFFER,J)}}t.bindFramebuffer(e.FRAMEBUFFER,null)}function dt(_,o,y){const te=i.get(_);o!==void 0&&pe(te.__webglFramebuffer,_,_.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),y!==void 0&&Oe(_)}function Ke(_){const o=_.texture,y=i.get(_),te=i.get(o);_.addEventListener("dispose",W);const ae=_.textures,J=_.isWebGLCubeRenderTarget===!0,Ae=ae.length>1;if(Ae||(te.__webglTexture===void 0&&(te.__webglTexture=e.createTexture()),te.__version=o.version,p.memory.textures++),J){y.__webglFramebuffer=[];for(let me=0;me<6;me++)if(o.mipmaps&&o.mipmaps.length>0){y.__webglFramebuffer[me]=[];for(let Ie=0;Ie<o.mipmaps.length;Ie++)y.__webglFramebuffer[me][Ie]=e.createFramebuffer()}else y.__webglFramebuffer[me]=e.createFramebuffer()}else{if(o.mipmaps&&o.mipmaps.length>0){y.__webglFramebuffer=[];for(let me=0;me<o.mipmaps.length;me++)y.__webglFramebuffer[me]=e.createFramebuffer()}else y.__webglFramebuffer=e.createFramebuffer();if(Ae)for(let me=0,Ie=ae.length;me<Ie;me++){const Be=i.get(ae[me]);Be.__webglTexture===void 0&&(Be.__webglTexture=e.createTexture(),p.memory.textures++)}if(_.samples>0&&ht(_)===!1){y.__webglMultisampledFramebuffer=e.createFramebuffer(),y.__webglColorRenderbuffer=[],t.bindFramebuffer(e.FRAMEBUFFER,y.__webglMultisampledFramebuffer);for(let me=0;me<ae.length;me++){const Ie=ae[me];y.__webglColorRenderbuffer[me]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,y.__webglColorRenderbuffer[me]);const Be=s.convert(Ie.format,Ie.colorSpace),fe=s.convert(Ie.type),ce=L(Ie.internalFormat,Be,fe,Ie.colorSpace,_.isXRRenderTarget===!0),xe=C(_);e.renderbufferStorageMultisample(e.RENDERBUFFER,xe,ce,_.width,_.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+me,e.RENDERBUFFER,y.__webglColorRenderbuffer[me])}e.bindRenderbuffer(e.RENDERBUFFER,null),_.depthBuffer&&(y.__webglDepthRenderbuffer=e.createRenderbuffer(),Ve(y.__webglDepthRenderbuffer,_,!0)),t.bindFramebuffer(e.FRAMEBUFFER,null)}}if(J){t.bindTexture(e.TEXTURE_CUBE_MAP,te.__webglTexture),Me(e.TEXTURE_CUBE_MAP,o);for(let me=0;me<6;me++)if(o.mipmaps&&o.mipmaps.length>0)for(let Ie=0;Ie<o.mipmaps.length;Ie++)pe(y.__webglFramebuffer[me][Ie],_,o,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ie);else pe(y.__webglFramebuffer[me],_,o,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+me,0);d(o)&&f(e.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ae){for(let me=0,Ie=ae.length;me<Ie;me++){const Be=ae[me],fe=i.get(Be);let ce=e.TEXTURE_2D;(_.isWebGL3DRenderTarget||_.isWebGLArrayRenderTarget)&&(ce=_.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(ce,fe.__webglTexture),Me(ce,Be),pe(y.__webglFramebuffer,_,Be,e.COLOR_ATTACHMENT0+me,ce,0),d(Be)&&f(ce)}t.unbindTexture()}else{let me=e.TEXTURE_2D;if((_.isWebGL3DRenderTarget||_.isWebGLArrayRenderTarget)&&(me=_.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(me,te.__webglTexture),Me(me,o),o.mipmaps&&o.mipmaps.length>0)for(let Ie=0;Ie<o.mipmaps.length;Ie++)pe(y.__webglFramebuffer[Ie],_,o,e.COLOR_ATTACHMENT0,me,Ie);else pe(y.__webglFramebuffer,_,o,e.COLOR_ATTACHMENT0,me,0);d(o)&&f(me),t.unbindTexture()}_.depthBuffer&&Oe(_)}function Je(_){const o=_.textures;for(let y=0,te=o.length;y<te;y++){const ae=o[y];if(d(ae)){const J=R(_),Ae=i.get(ae).__webglTexture;t.bindTexture(J,Ae),f(J),t.unbindTexture()}}}const it=[],Ye=[];function pt(_){if(_.samples>0){if(ht(_)===!1){const o=_.textures,y=_.width,te=_.height;let ae=e.COLOR_BUFFER_BIT;const J=_.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Ae=i.get(_),me=o.length>1;if(me)for(let Be=0;Be<o.length;Be++)t.bindFramebuffer(e.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Be,e.RENDERBUFFER,null),t.bindFramebuffer(e.FRAMEBUFFER,Ae.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Be,e.TEXTURE_2D,null,0);t.bindFramebuffer(e.READ_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer);const Ie=_.texture.mipmaps;Ie&&Ie.length>0?t.bindFramebuffer(e.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer[0]):t.bindFramebuffer(e.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer);for(let Be=0;Be<o.length;Be++){if(_.resolveDepthBuffer&&(_.depthBuffer&&(ae|=e.DEPTH_BUFFER_BIT),_.stencilBuffer&&_.resolveStencilBuffer&&(ae|=e.STENCIL_BUFFER_BIT)),me){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,Ae.__webglColorRenderbuffer[Be]);const fe=i.get(o[Be]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,fe,0)}e.blitFramebuffer(0,0,y,te,0,0,y,te,ae,e.NEAREST),N===!0&&(it.length=0,Ye.length=0,it.push(e.COLOR_ATTACHMENT0+Be),_.depthBuffer&&_.resolveDepthBuffer===!1&&(it.push(J),Ye.push(J),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,Ye)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,it))}if(t.bindFramebuffer(e.READ_FRAMEBUFFER,null),t.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),me)for(let Be=0;Be<o.length;Be++){t.bindFramebuffer(e.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Be,e.RENDERBUFFER,Ae.__webglColorRenderbuffer[Be]);const fe=i.get(o[Be]).__webglTexture;t.bindFramebuffer(e.FRAMEBUFFER,Ae.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Be,e.TEXTURE_2D,fe,0)}t.bindFramebuffer(e.DRAW_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer)}else if(_.depthBuffer&&_.resolveDepthBuffer===!1&&N){const o=_.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[o])}}}function C(_){return Math.min(c.maxSamples,_.samples)}function ht(_){const o=i.get(_);return _.samples>0&&n.has("WEBGL_multisampled_render_to_texture")===!0&&o.__useRenderToTexture!==!1}function Qe(_){const o=p.render.frame;U.get(_)!==o&&(U.set(_,o),_.update())}function at(_,o){const y=_.colorSpace,te=_.format,ae=_.type;return _.isCompressedTexture===!0||_.isVideoTexture===!0||y!==yt&&y!==un&&(_t.getTransfer(y)===lt?(te!==Mt||ae!==Wt)&&st("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ft("WebGLTextures: Unsupported texture color space:",y)),o}function Pe(_){return typeof HTMLImageElement<"u"&&_ instanceof HTMLImageElement?(b.width=_.naturalWidth||_.width,b.height=_.naturalHeight||_.height):typeof VideoFrame<"u"&&_ instanceof VideoFrame?(b.width=_.displayWidth,b.height=_.displayHeight):(b.width=_.width,b.height=_.height),b}this.allocateTextureUnit=ee,this.resetTextureUnits=X,this.setTexture2D=ne,this.setTexture2DArray=z,this.setTexture3D=Y,this.setTextureCube=_e,this.rebindTextures=dt,this.setupRenderTarget=Ke,this.updateRenderTargetMipmap=Je,this.updateMultisampleRenderTarget=pt,this.setupDepthRenderbuffer=Oe,this.setupFrameBufferTexture=pe,this.useMultisampledRTT=ht,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function bu(e,n){function t(i,c=un){let s;const p=_t.getTransfer(c);if(i===Wt)return e.UNSIGNED_BYTE;if(i===qr)return e.UNSIGNED_SHORT_4_4_4_4;if(i===Kr)return e.UNSIGNED_SHORT_5_5_5_1;if(i===co)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===fo)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===uo)return e.BYTE;if(i===po)return e.SHORT;if(i===$n)return e.UNSIGNED_SHORT;if(i===Qr)return e.INT;if(i===sn)return e.UNSIGNED_INT;if(i===Ft)return e.FLOAT;if(i===bt)return e.HALF_FLOAT;if(i===ho)return e.ALPHA;if(i===mo)return e.RGB;if(i===Mt)return e.RGBA;if(i===mn)return e.DEPTH_COMPONENT;if(i===pn)return e.DEPTH_STENCIL;if(i===bn)return e.RED;if(i===Yr)return e.RED_INTEGER;if(i===zt)return e.RG;if(i===Xr)return e.RG_INTEGER;if(i===zr)return e.RGBA_INTEGER;if(i===ri||i===ai||i===oi||i===si)if(p===lt)if(s=n.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===ri)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ai)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===oi)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===si)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=n.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===ri)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ai)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===oi)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===si)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Li||i===Di||i===Ii||i===Ni)if(s=n.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Li)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Di)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ii)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ni)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===yi||i===Fi||i===Oi||i===Bi||i===Gi||i===Hi||i===Vi)if(s=n.get("WEBGL_compressed_texture_etc"),s!==null){if(i===yi||i===Fi)return p===lt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Oi)return p===lt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===Bi)return s.COMPRESSED_R11_EAC;if(i===Gi)return s.COMPRESSED_SIGNED_R11_EAC;if(i===Hi)return s.COMPRESSED_RG11_EAC;if(i===Vi)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===ki||i===Wi||i===zi||i===Xi||i===Yi||i===qi||i===Ki||i===Zi||i===$i||i===Qi||i===Ji||i===ji||i===er||i===tr)if(s=n.get("WEBGL_compressed_texture_astc"),s!==null){if(i===ki)return p===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Wi)return p===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===zi)return p===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Xi)return p===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Yi)return p===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===qi)return p===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ki)return p===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Zi)return p===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===$i)return p===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Qi)return p===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ji)return p===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ji)return p===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===er)return p===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===tr)return p===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===nr||i===ir||i===rr)if(s=n.get("EXT_texture_compression_bptc"),s!==null){if(i===nr)return p===lt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ir)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===rr)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ar||i===or||i===sr||i===lr)if(s=n.get("EXT_texture_compression_rgtc"),s!==null){if(i===ar)return s.COMPRESSED_RED_RGTC1_EXT;if(i===or)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===sr)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===lr)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Dn?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:t}}const Cu=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Pu=`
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

}`;class wu{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(n,t){if(this.texture===null){const i=new Zr(n.texture);(n.depthNear!==t.depthNear||n.depthFar!==t.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=i}}getMesh(n){if(this.texture!==null&&this.mesh===null){const t=n.cameras[0].viewport,i=new qt({vertexShader:Cu,fragmentShader:Pu,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Yt(new $r(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Uu extends wa{constructor(n,t){super();const i=this;let c=null,s=1,p=null,M="local-floor",N=1,b=null,U=null,A=null,m=null,x=null,w=null;const B=typeof XRWebGLBinding<"u",d=new wu,f={},R=t.getContextAttributes();let L=null,D=null;const V=[],F=[],W=new Rt;let h=null;const S=new Pn;S.viewport=new xt;const le=new Pn;le.viewport=new xt;const I=[S,le],X=new Ua;let ee=null,$=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let ue=V[q];return ue===void 0&&(ue=new ni,V[q]=ue),ue.getTargetRaySpace()},this.getControllerGrip=function(q){let ue=V[q];return ue===void 0&&(ue=new ni,V[q]=ue),ue.getGripSpace()},this.getHand=function(q){let ue=V[q];return ue===void 0&&(ue=new ni,V[q]=ue),ue.getHandSpace()};function ne(q){const ue=F.indexOf(q.inputSource);if(ue===-1)return;const pe=V[ue];pe!==void 0&&(pe.update(q.inputSource,q.frame,b||p),pe.dispatchEvent({type:q.type,data:q.inputSource}))}function z(){c.removeEventListener("select",ne),c.removeEventListener("selectstart",ne),c.removeEventListener("selectend",ne),c.removeEventListener("squeeze",ne),c.removeEventListener("squeezestart",ne),c.removeEventListener("squeezeend",ne),c.removeEventListener("end",z),c.removeEventListener("inputsourceschange",Y);for(let q=0;q<V.length;q++){const ue=F[q];ue!==null&&(F[q]=null,V[q].disconnect(ue))}ee=null,$=null,d.reset();for(const q in f)delete f[q];n.setRenderTarget(L),x=null,m=null,A=null,c=null,D=null,tt.stop(),i.isPresenting=!1,n.setPixelRatio(h),n.setSize(W.width,W.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){s=q,i.isPresenting===!0&&st("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){M=q,i.isPresenting===!0&&st("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return b||p},this.setReferenceSpace=function(q){b=q},this.getBaseLayer=function(){return m!==null?m:x},this.getBinding=function(){return A===null&&B&&(A=new XRWebGLBinding(c,t)),A},this.getFrame=function(){return w},this.getSession=function(){return c},this.setSession=async function(q){if(c=q,c!==null){if(L=n.getRenderTarget(),c.addEventListener("select",ne),c.addEventListener("selectstart",ne),c.addEventListener("selectend",ne),c.addEventListener("squeeze",ne),c.addEventListener("squeezestart",ne),c.addEventListener("squeezeend",ne),c.addEventListener("end",z),c.addEventListener("inputsourceschange",Y),R.xrCompatible!==!0&&await t.makeXRCompatible(),h=n.getPixelRatio(),n.getSize(W),B&&"createProjectionLayer"in XRWebGLBinding.prototype){let pe=null,Ve=null,ye=null;R.depth&&(ye=R.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,pe=R.stencil?pn:mn,Ve=R.stencil?Dn:sn);const Oe={colorFormat:t.RGBA8,depthFormat:ye,scaleFactor:s};A=this.getBinding(),m=A.createProjectionLayer(Oe),c.updateRenderState({layers:[m]}),n.setPixelRatio(1),n.setSize(m.textureWidth,m.textureHeight,!1),D=new Ot(m.textureWidth,m.textureHeight,{format:Mt,type:Wt,depthTexture:new Zn(m.textureWidth,m.textureHeight,Ve,void 0,void 0,void 0,void 0,void 0,void 0,pe),stencilBuffer:R.stencil,colorSpace:n.outputColorSpace,samples:R.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}else{const pe={antialias:R.antialias,alpha:!0,depth:R.depth,stencil:R.stencil,framebufferScaleFactor:s};x=new XRWebGLLayer(c,t,pe),c.updateRenderState({baseLayer:x}),n.setPixelRatio(1),n.setSize(x.framebufferWidth,x.framebufferHeight,!1),D=new Ot(x.framebufferWidth,x.framebufferHeight,{format:Mt,type:Wt,colorSpace:n.outputColorSpace,stencilBuffer:R.stencil,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1})}D.isXRRenderTarget=!0,this.setFoveation(N),b=null,p=await c.requestReferenceSpace(M),tt.setContext(c),tt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(c!==null)return c.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function Y(q){for(let ue=0;ue<q.removed.length;ue++){const pe=q.removed[ue],Ve=F.indexOf(pe);Ve>=0&&(F[Ve]=null,V[Ve].disconnect(pe))}for(let ue=0;ue<q.added.length;ue++){const pe=q.added[ue];let Ve=F.indexOf(pe);if(Ve===-1){for(let Oe=0;Oe<V.length;Oe++)if(Oe>=F.length){F.push(pe),Ve=Oe;break}else if(F[Oe]===null){F[Oe]=pe,Ve=Oe;break}if(Ve===-1)break}const ye=V[Ve];ye&&ye.connect(pe)}}const _e=new Xe,he=new Xe;function Ce(q,ue,pe){_e.setFromMatrixPosition(ue.matrixWorld),he.setFromMatrixPosition(pe.matrixWorld);const Ve=_e.distanceTo(he),ye=ue.projectionMatrix.elements,Oe=pe.projectionMatrix.elements,dt=ye[14]/(ye[10]-1),Ke=ye[14]/(ye[10]+1),Je=(ye[9]+1)/ye[5],it=(ye[9]-1)/ye[5],Ye=(ye[8]-1)/ye[0],pt=(Oe[8]+1)/Oe[0],C=dt*Ye,ht=dt*pt,Qe=Ve/(-Ye+pt),at=Qe*-Ye;if(ue.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(at),q.translateZ(Qe),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),ye[10]===-1)q.projectionMatrix.copy(ue.projectionMatrix),q.projectionMatrixInverse.copy(ue.projectionMatrixInverse);else{const Pe=dt+Qe,_=Ke+Qe,o=C-at,y=ht+(Ve-at),te=Je*Ke/_*Pe,ae=it*Ke/_*Pe;q.projectionMatrix.makePerspective(o,y,te,ae,Pe,_),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function Ne(q,ue){ue===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(ue.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(c===null)return;let ue=q.near,pe=q.far;d.texture!==null&&(d.depthNear>0&&(ue=d.depthNear),d.depthFar>0&&(pe=d.depthFar)),X.near=le.near=S.near=ue,X.far=le.far=S.far=pe,(ee!==X.near||$!==X.far)&&(c.updateRenderState({depthNear:X.near,depthFar:X.far}),ee=X.near,$=X.far),X.layers.mask=q.layers.mask|6,S.layers.mask=X.layers.mask&-5,le.layers.mask=X.layers.mask&-3;const Ve=q.parent,ye=X.cameras;Ne(X,Ve);for(let Oe=0;Oe<ye.length;Oe++)Ne(ye[Oe],Ve);ye.length===2?Ce(X,S,le):X.projectionMatrix.copy(S.projectionMatrix),Me(q,X,Ve)};function Me(q,ue,pe){pe===null?q.matrix.copy(ue.matrixWorld):(q.matrix.copy(pe.matrixWorld),q.matrix.invert(),q.matrix.multiply(ue.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(ue.projectionMatrix),q.projectionMatrixInverse.copy(ue.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=La*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return X},this.getFoveation=function(){if(!(m===null&&x===null))return N},this.setFoveation=function(q){N=q,m!==null&&(m.fixedFoveation=q),x!==null&&x.fixedFoveation!==void 0&&(x.fixedFoveation=q)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(X)},this.getCameraTexture=function(q){return f[q]};let He=null;function rt(q,ue){if(U=ue.getViewerPose(b||p),w=ue,U!==null){const pe=U.views;x!==null&&(n.setRenderTargetFramebuffer(D,x.framebuffer),n.setRenderTarget(D));let Ve=!1;pe.length!==X.cameras.length&&(X.cameras.length=0,Ve=!0);for(let Ke=0;Ke<pe.length;Ke++){const Je=pe[Ke];let it=null;if(x!==null)it=x.getViewport(Je);else{const pt=A.getViewSubImage(m,Je);it=pt.viewport,Ke===0&&(n.setRenderTargetTextures(D,pt.colorTexture,pt.depthStencilTexture),n.setRenderTarget(D))}let Ye=I[Ke];Ye===void 0&&(Ye=new Pn,Ye.layers.enable(Ke),Ye.viewport=new xt,I[Ke]=Ye),Ye.matrix.fromArray(Je.transform.matrix),Ye.matrix.decompose(Ye.position,Ye.quaternion,Ye.scale),Ye.projectionMatrix.fromArray(Je.projectionMatrix),Ye.projectionMatrixInverse.copy(Ye.projectionMatrix).invert(),Ye.viewport.set(it.x,it.y,it.width,it.height),Ke===0&&(X.matrix.copy(Ye.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale)),Ve===!0&&X.cameras.push(Ye)}const ye=c.enabledFeatures;if(ye&&ye.includes("depth-sensing")&&c.depthUsage=="gpu-optimized"&&B){A=i.getBinding();const Ke=A.getDepthInformation(pe[0]);Ke&&Ke.isValid&&Ke.texture&&d.init(Ke,c.renderState)}if(ye&&ye.includes("camera-access")&&B){n.state.unbindTexture(),A=i.getBinding();for(let Ke=0;Ke<pe.length;Ke++){const Je=pe[Ke].camera;if(Je){let it=f[Je];it||(it=new Zr,f[Je]=it);const Ye=A.getCameraImage(Je);it.sourceTexture=Ye}}}}for(let pe=0;pe<V.length;pe++){const Ve=F[pe],ye=V[pe];Ve!==null&&ye!==void 0&&ye.update(Ve,ue,b||p)}He&&He(q,ue),ue.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ue}),w=null}const tt=new ua;tt.setAnimationLoop(rt),this.setAnimationLoop=function(q){He=q},this.dispose=function(){}}}const rn=new ta,Lu=new en;function Du(e,n){function t(d,f){d.matrixAutoUpdate===!0&&d.updateMatrix(),f.value.copy(d.matrix)}function i(d,f){f.color.getRGB(d.fogColor.value,ea(e)),f.isFog?(d.fogNear.value=f.near,d.fogFar.value=f.far):f.isFogExp2&&(d.fogDensity.value=f.density)}function c(d,f,R,L,D){f.isMeshBasicMaterial?s(d,f):f.isMeshLambertMaterial?(s(d,f),f.envMap&&(d.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(s(d,f),A(d,f)):f.isMeshPhongMaterial?(s(d,f),U(d,f),f.envMap&&(d.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(s(d,f),m(d,f),f.isMeshPhysicalMaterial&&x(d,f,D)):f.isMeshMatcapMaterial?(s(d,f),w(d,f)):f.isMeshDepthMaterial?s(d,f):f.isMeshDistanceMaterial?(s(d,f),B(d,f)):f.isMeshNormalMaterial?s(d,f):f.isLineBasicMaterial?(p(d,f),f.isLineDashedMaterial&&M(d,f)):f.isPointsMaterial?N(d,f,R,L):f.isSpriteMaterial?b(d,f):f.isShadowMaterial?(d.color.value.copy(f.color),d.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(d,f){d.opacity.value=f.opacity,f.color&&d.diffuse.value.copy(f.color),f.emissive&&d.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(d.map.value=f.map,t(f.map,d.mapTransform)),f.alphaMap&&(d.alphaMap.value=f.alphaMap,t(f.alphaMap,d.alphaMapTransform)),f.bumpMap&&(d.bumpMap.value=f.bumpMap,t(f.bumpMap,d.bumpMapTransform),d.bumpScale.value=f.bumpScale,f.side===Ct&&(d.bumpScale.value*=-1)),f.normalMap&&(d.normalMap.value=f.normalMap,t(f.normalMap,d.normalMapTransform),d.normalScale.value.copy(f.normalScale),f.side===Ct&&d.normalScale.value.negate()),f.displacementMap&&(d.displacementMap.value=f.displacementMap,t(f.displacementMap,d.displacementMapTransform),d.displacementScale.value=f.displacementScale,d.displacementBias.value=f.displacementBias),f.emissiveMap&&(d.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,d.emissiveMapTransform)),f.specularMap&&(d.specularMap.value=f.specularMap,t(f.specularMap,d.specularMapTransform)),f.alphaTest>0&&(d.alphaTest.value=f.alphaTest);const R=n.get(f),L=R.envMap,D=R.envMapRotation;L&&(d.envMap.value=L,rn.copy(D),rn.x*=-1,rn.y*=-1,rn.z*=-1,L.isCubeTexture&&L.isRenderTargetTexture===!1&&(rn.y*=-1,rn.z*=-1),d.envMapRotation.value.setFromMatrix4(Lu.makeRotationFromEuler(rn)),d.flipEnvMap.value=L.isCubeTexture&&L.isRenderTargetTexture===!1?-1:1,d.reflectivity.value=f.reflectivity,d.ior.value=f.ior,d.refractionRatio.value=f.refractionRatio),f.lightMap&&(d.lightMap.value=f.lightMap,d.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,d.lightMapTransform)),f.aoMap&&(d.aoMap.value=f.aoMap,d.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,d.aoMapTransform))}function p(d,f){d.diffuse.value.copy(f.color),d.opacity.value=f.opacity,f.map&&(d.map.value=f.map,t(f.map,d.mapTransform))}function M(d,f){d.dashSize.value=f.dashSize,d.totalSize.value=f.dashSize+f.gapSize,d.scale.value=f.scale}function N(d,f,R,L){d.diffuse.value.copy(f.color),d.opacity.value=f.opacity,d.size.value=f.size*R,d.scale.value=L*.5,f.map&&(d.map.value=f.map,t(f.map,d.uvTransform)),f.alphaMap&&(d.alphaMap.value=f.alphaMap,t(f.alphaMap,d.alphaMapTransform)),f.alphaTest>0&&(d.alphaTest.value=f.alphaTest)}function b(d,f){d.diffuse.value.copy(f.color),d.opacity.value=f.opacity,d.rotation.value=f.rotation,f.map&&(d.map.value=f.map,t(f.map,d.mapTransform)),f.alphaMap&&(d.alphaMap.value=f.alphaMap,t(f.alphaMap,d.alphaMapTransform)),f.alphaTest>0&&(d.alphaTest.value=f.alphaTest)}function U(d,f){d.specular.value.copy(f.specular),d.shininess.value=Math.max(f.shininess,1e-4)}function A(d,f){f.gradientMap&&(d.gradientMap.value=f.gradientMap)}function m(d,f){d.metalness.value=f.metalness,f.metalnessMap&&(d.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,d.metalnessMapTransform)),d.roughness.value=f.roughness,f.roughnessMap&&(d.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,d.roughnessMapTransform)),f.envMap&&(d.envMapIntensity.value=f.envMapIntensity)}function x(d,f,R){d.ior.value=f.ior,f.sheen>0&&(d.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),d.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(d.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,d.sheenColorMapTransform)),f.sheenRoughnessMap&&(d.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,d.sheenRoughnessMapTransform))),f.clearcoat>0&&(d.clearcoat.value=f.clearcoat,d.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(d.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,d.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(d.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Ct&&d.clearcoatNormalScale.value.negate())),f.dispersion>0&&(d.dispersion.value=f.dispersion),f.iridescence>0&&(d.iridescence.value=f.iridescence,d.iridescenceIOR.value=f.iridescenceIOR,d.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],d.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(d.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,d.iridescenceMapTransform)),f.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),f.transmission>0&&(d.transmission.value=f.transmission,d.transmissionSamplerMap.value=R.texture,d.transmissionSamplerSize.value.set(R.width,R.height),f.transmissionMap&&(d.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,d.transmissionMapTransform)),d.thickness.value=f.thickness,f.thicknessMap&&(d.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=f.attenuationDistance,d.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(d.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(d.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=f.specularIntensity,d.specularColor.value.copy(f.specularColor),f.specularColorMap&&(d.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,d.specularColorMapTransform)),f.specularIntensityMap&&(d.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,d.specularIntensityMapTransform))}function w(d,f){f.matcap&&(d.matcap.value=f.matcap)}function B(d,f){const R=n.get(f).light;d.referencePosition.value.setFromMatrixPosition(R.matrixWorld),d.nearDistance.value=R.shadow.camera.near,d.farDistance.value=R.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:c}}function Iu(e,n,t,i){let c={},s={},p=[];const M=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function N(R,L){const D=L.program;i.uniformBlockBinding(R,D)}function b(R,L){let D=c[R.id];D===void 0&&(w(R),D=U(R),c[R.id]=D,R.addEventListener("dispose",d));const V=L.program;i.updateUBOMapping(R,V);const F=n.render.frame;s[R.id]!==F&&(m(R),s[R.id]=F)}function U(R){const L=A();R.__bindingPointIndex=L;const D=e.createBuffer(),V=R.__size,F=R.usage;return e.bindBuffer(e.UNIFORM_BUFFER,D),e.bufferData(e.UNIFORM_BUFFER,V,F),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,L,D),D}function A(){for(let R=0;R<M;R++)if(p.indexOf(R)===-1)return p.push(R),R;return ft("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function m(R){const L=c[R.id],D=R.uniforms,V=R.__cache;e.bindBuffer(e.UNIFORM_BUFFER,L);for(let F=0,W=D.length;F<W;F++){const h=Array.isArray(D[F])?D[F]:[D[F]];for(let S=0,le=h.length;S<le;S++){const I=h[S];if(x(I,F,S,V)===!0){const X=I.__offset,ee=Array.isArray(I.value)?I.value:[I.value];let $=0;for(let ne=0;ne<ee.length;ne++){const z=ee[ne],Y=B(z);typeof z=="number"||typeof z=="boolean"?(I.__data[0]=z,e.bufferSubData(e.UNIFORM_BUFFER,X+$,I.__data)):z.isMatrix3?(I.__data[0]=z.elements[0],I.__data[1]=z.elements[1],I.__data[2]=z.elements[2],I.__data[3]=0,I.__data[4]=z.elements[3],I.__data[5]=z.elements[4],I.__data[6]=z.elements[5],I.__data[7]=0,I.__data[8]=z.elements[6],I.__data[9]=z.elements[7],I.__data[10]=z.elements[8],I.__data[11]=0):(z.toArray(I.__data,$),$+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,X,I.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function x(R,L,D,V){const F=R.value,W=L+"_"+D;if(V[W]===void 0)return typeof F=="number"||typeof F=="boolean"?V[W]=F:V[W]=F.clone(),!0;{const h=V[W];if(typeof F=="number"||typeof F=="boolean"){if(h!==F)return V[W]=F,!0}else if(h.equals(F)===!1)return h.copy(F),!0}return!1}function w(R){const L=R.uniforms;let D=0;const V=16;for(let W=0,h=L.length;W<h;W++){const S=Array.isArray(L[W])?L[W]:[L[W]];for(let le=0,I=S.length;le<I;le++){const X=S[le],ee=Array.isArray(X.value)?X.value:[X.value];for(let $=0,ne=ee.length;$<ne;$++){const z=ee[$],Y=B(z),_e=D%V,he=_e%Y.boundary,Ce=_e+he;D+=he,Ce!==0&&V-Ce<Y.storage&&(D+=V-Ce),X.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),X.__offset=D,D+=Y.storage}}}const F=D%V;return F>0&&(D+=V-F),R.__size=D,R.__cache={},this}function B(R){const L={boundary:0,storage:0};return typeof R=="number"||typeof R=="boolean"?(L.boundary=4,L.storage=4):R.isVector2?(L.boundary=8,L.storage=8):R.isVector3||R.isColor?(L.boundary=16,L.storage=12):R.isVector4?(L.boundary=16,L.storage=16):R.isMatrix3?(L.boundary=48,L.storage=48):R.isMatrix4?(L.boundary=64,L.storage=64):R.isTexture?st("WebGLRenderer: Texture samplers can not be part of an uniforms group."):st("WebGLRenderer: Unsupported uniform value type.",R),L}function d(R){const L=R.target;L.removeEventListener("dispose",d);const D=p.indexOf(L.__bindingPointIndex);p.splice(D,1),e.deleteBuffer(c[L.id]),delete c[L.id],delete s[L.id]}function f(){for(const R in c)e.deleteBuffer(c[R]);p=[],c={},s={}}return{bind:N,update:b,dispose:f}}const Nu=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Vt=null;function yu(){return Vt===null&&(Vt=new Da(Nu,16,16,zt,bt),Vt.name="DFG_LUT",Vt.minFilter=Tt,Vt.magFilter=Tt,Vt.wrapS=vi,Vt.wrapT=vi,Vt.generateMipmaps=!1,Vt.needsUpdate=!0),Vt}class Ju{constructor(n={}){const{canvas:t=Aa(),context:i=null,depth:c=!0,stencil:s=!1,alpha:p=!1,antialias:M=!1,premultipliedAlpha:N=!0,preserveDrawingBuffer:b=!1,powerPreference:U="default",failIfMajorPerformanceCaveat:A=!1,reversedDepthBuffer:m=!1,outputBufferType:x=Wt}=n;this.isWebGLRenderer=!0;let w;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");w=i.getContextAttributes().alpha}else w=p;const B=x,d=new Set([zr,Xr,Yr]),f=new Set([Wt,sn,$n,Dn,qr,Kr]),R=new Uint32Array(4),L=new Int32Array(4);let D=null,V=null;const F=[],W=[];let h=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Xt,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const S=this;let le=!1;this._outputColorSpace=Ra;let I=0,X=0,ee=null,$=-1,ne=null;const z=new xt,Y=new xt;let _e=null;const he=new ct(0);let Ce=0,Ne=t.width,Me=t.height,He=1,rt=null,tt=null;const q=new xt(0,0,Ne,Me),ue=new xt(0,0,Ne,Me);let pe=!1;const Ve=new Hr;let ye=!1,Oe=!1;const dt=new en,Ke=new Xe,Je=new xt,it={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ye=!1;function pt(){return ee===null?He:1}let C=i;function ht(a,l){return t.getContext(a,l)}try{const a={alpha:!0,depth:c,stencil:s,antialias:M,premultipliedAlpha:N,preserveDrawingBuffer:b,powerPreference:U,failIfMajorPerformanceCaveat:A};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${ba}`),t.addEventListener("webglcontextlost",be,!1),t.addEventListener("webglcontextrestored",ke,!1),t.addEventListener("webglcontextcreationerror",ot,!1),C===null){const l="webgl2";if(C=ht(l,a),C===null)throw ht(l)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(a){throw ft("WebGLRenderer: "+a.message),a}let Qe,at,Pe,_,o,y,te,ae,J,Ae,me,Ie,Be,fe,ce,xe,Re,Se,Fe,P,ge,k,Te;function de(){Qe=new yc(C),Qe.init(),ge=new bu(C,Qe),at=new Cc(C,Qe,n,ge),Pe=new Au(C,Qe),at.reversedDepthBuffer&&m&&Pe.buffers.depth.setReversed(!0),_=new Bc(C),o=new fu,y=new Ru(C,Qe,Pe,o,at,ge,_),te=new Nc(S),ae=new Wo(C),k=new Rc(C,ae),J=new Fc(C,ae,_,k),Ae=new Hc(C,J,ae,k,_),Se=new Gc(C,at,y),ce=new Pc(o),me=new cu(S,te,Qe,at,k,ce),Ie=new Du(S,o),Be=new du,fe=new vu(Qe),Re=new Ac(S,te,Pe,Ae,w,N),xe=new Tu(S,Ae,at),Te=new Iu(C,_,at,Pe),Fe=new bc(C,Qe,_),P=new Oc(C,Qe,_),_.programs=me.programs,S.capabilities=at,S.extensions=Qe,S.properties=o,S.renderLists=Be,S.shadowMap=xe,S.state=Pe,S.info=_}de(),B!==Wt&&(h=new kc(B,t.width,t.height,c,s));const Q=new Uu(S,C);this.xr=Q,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){const a=Qe.get("WEBGL_lose_context");a&&a.loseContext()},this.forceContextRestore=function(){const a=Qe.get("WEBGL_lose_context");a&&a.restoreContext()},this.getPixelRatio=function(){return He},this.setPixelRatio=function(a){a!==void 0&&(He=a,this.setSize(Ne,Me,!1))},this.getSize=function(a){return a.set(Ne,Me)},this.setSize=function(a,l,T=!0){if(Q.isPresenting){st("WebGLRenderer: Can't change size while VR device is presenting.");return}Ne=a,Me=l,t.width=Math.floor(a*He),t.height=Math.floor(l*He),T===!0&&(t.style.width=a+"px",t.style.height=l+"px"),h!==null&&h.setSize(t.width,t.height),this.setViewport(0,0,a,l)},this.getDrawingBufferSize=function(a){return a.set(Ne*He,Me*He).floor()},this.setDrawingBufferSize=function(a,l,T){Ne=a,Me=l,He=T,t.width=Math.floor(a*T),t.height=Math.floor(l*T),this.setViewport(0,0,a,l)},this.setEffects=function(a){if(B===Wt){console.error("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(a){for(let l=0;l<a.length;l++)if(a[l].isOutputPass===!0){console.warn("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}h.setEffects(a||[])},this.getCurrentViewport=function(a){return a.copy(z)},this.getViewport=function(a){return a.copy(q)},this.setViewport=function(a,l,T,v){a.isVector4?q.set(a.x,a.y,a.z,a.w):q.set(a,l,T,v),Pe.viewport(z.copy(q).multiplyScalar(He).round())},this.getScissor=function(a){return a.copy(ue)},this.setScissor=function(a,l,T,v){a.isVector4?ue.set(a.x,a.y,a.z,a.w):ue.set(a,l,T,v),Pe.scissor(Y.copy(ue).multiplyScalar(He).round())},this.getScissorTest=function(){return pe},this.setScissorTest=function(a){Pe.setScissorTest(pe=a)},this.setOpaqueSort=function(a){rt=a},this.setTransparentSort=function(a){tt=a},this.getClearColor=function(a){return a.copy(Re.getClearColor())},this.setClearColor=function(){Re.setClearColor(...arguments)},this.getClearAlpha=function(){return Re.getClearAlpha()},this.setClearAlpha=function(){Re.setClearAlpha(...arguments)},this.clear=function(a=!0,l=!0,T=!0){let v=0;if(a){let g=!1;if(ee!==null){const G=ee.texture.format;g=d.has(G)}if(g){const G=ee.texture.type,K=f.has(G),H=Re.getClearColor(),Z=Re.getClearAlpha(),re=H.r,ie=H.g,se=H.b;K?(R[0]=re,R[1]=ie,R[2]=se,R[3]=Z,C.clearBufferuiv(C.COLOR,0,R)):(L[0]=re,L[1]=ie,L[2]=se,L[3]=Z,C.clearBufferiv(C.COLOR,0,L))}else v|=C.COLOR_BUFFER_BIT}l&&(v|=C.DEPTH_BUFFER_BIT),T&&(v|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),v!==0&&C.clear(v)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",be,!1),t.removeEventListener("webglcontextrestored",ke,!1),t.removeEventListener("webglcontextcreationerror",ot,!1),Re.dispose(),Be.dispose(),fe.dispose(),o.dispose(),te.dispose(),Ae.dispose(),k.dispose(),Te.dispose(),me.dispose(),Q.dispose(),Q.removeEventListener("sessionstart",On),Q.removeEventListener("sessionend",Bn),Bt.stop()};function be(a){a.preventDefault(),Ci("WebGLRenderer: Context Lost."),le=!0}function ke(){Ci("WebGLRenderer: Context Restored."),le=!1;const a=_.autoReset,l=xe.enabled,T=xe.autoUpdate,v=xe.needsUpdate,g=xe.type;de(),_.autoReset=a,xe.enabled=l,xe.autoUpdate=T,xe.needsUpdate=v,xe.type=g}function ot(a){ft("WebGLRenderer: A WebGL context could not be created. Reason: ",a.statusMessage)}function nt(a){const l=a.target;l.removeEventListener("dispose",nt),Lt(l)}function Lt(a){Dt(a),o.remove(a)}function Dt(a){const l=o.get(a).programs;l!==void 0&&(l.forEach(function(T){me.releaseProgram(T)}),a.isShaderMaterial&&me.releaseShaderCache(a))}this.renderBufferDirect=function(a,l,T,v,g,G){l===null&&(l=it);const K=g.isMesh&&g.matrixWorld.determinant()<0,H=Ht(a,l,T,v,g);Pe.setMaterial(v,K);let Z=T.index,re=1;if(v.wireframe===!0){if(Z=J.getWireframeAttribute(T),Z===void 0)return;re=2}const ie=T.drawRange,se=T.attributes.position;let oe=ie.start*re,we=(ie.start+ie.count)*re;G!==null&&(oe=Math.max(oe,G.start*re),we=Math.min(we,(G.start+G.count)*re)),Z!==null?(oe=Math.max(oe,0),we=Math.min(we,Z.count)):se!=null&&(oe=Math.max(oe,0),we=Math.min(we,se.count));const Ge=we-oe;if(Ge<0||Ge===1/0)return;k.setup(g,v,H,T,Z);let ze,De=Fe;if(Z!==null&&(ze=ae.get(Z),De=P,De.setIndex(ze)),g.isMesh)v.wireframe===!0?(Pe.setLineWidth(v.wireframeLinewidth*pt()),De.setMode(C.LINES)):De.setMode(C.TRIANGLES);else if(g.isLine){let Ue=v.linewidth;Ue===void 0&&(Ue=1),Pe.setLineWidth(Ue*pt()),g.isLineSegments?De.setMode(C.LINES):g.isLineLoop?De.setMode(C.LINE_LOOP):De.setMode(C.LINE_STRIP)}else g.isPoints?De.setMode(C.POINTS):g.isSprite&&De.setMode(C.TRIANGLES);if(g.isBatchedMesh)if(g._multiDrawInstances!==null)Vr("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),De.renderMultiDrawInstances(g._multiDrawStarts,g._multiDrawCounts,g._multiDrawCount,g._multiDrawInstances);else if(Qe.get("WEBGL_multi_draw"))De.renderMultiDraw(g._multiDrawStarts,g._multiDrawCounts,g._multiDrawCount);else{const Ue=g._multiDrawStarts,ve=g._multiDrawCounts,je=g._multiDrawCount,Le=Z?ae.get(Z).bytesPerElement:1,We=o.get(v).currentProgram.getUniforms();for(let $e=0;$e<je;$e++)We.setValue(C,"_gl_DrawID",$e),De.render(Ue[$e]/Le,ve[$e])}else if(g.isInstancedMesh)De.renderInstances(oe,Ge,g.count);else if(T.isInstancedBufferGeometry){const Ue=T._maxInstanceCount!==void 0?T._maxInstanceCount:1/0,ve=Math.min(T.instanceCount,Ue);De.renderInstances(oe,Ge,ve)}else De.render(oe,Ge)};function Fn(a,l,T){a.transparent===!0&&a.side===Kt&&a.forceSinglePass===!1?(a.side=Ct,a.needsUpdate=!0,tn(a,l,T),a.side=Ln,a.needsUpdate=!0,tn(a,l,T),a.side=Kt):tn(a,l,T)}this.compile=function(a,l,T=null){T===null&&(T=a),V=fe.get(T),V.init(l),W.push(V),T.traverseVisible(function(g){g.isLight&&g.layers.test(l.layers)&&(V.pushLight(g),g.castShadow&&V.pushShadow(g))}),a!==T&&a.traverseVisible(function(g){g.isLight&&g.layers.test(l.layers)&&(V.pushLight(g),g.castShadow&&V.pushShadow(g))}),V.setupLights();const v=new Set;return a.traverse(function(g){if(!(g.isMesh||g.isPoints||g.isLine||g.isSprite))return;const G=g.material;if(G)if(Array.isArray(G))for(let K=0;K<G.length;K++){const H=G[K];Fn(H,T,g),v.add(H)}else Fn(G,T,g),v.add(G)}),V=W.pop(),v},this.compileAsync=function(a,l,T=null){const v=this.compile(a,l,T);return new Promise(g=>{function G(){if(v.forEach(function(K){o.get(K).currentProgram.isReady()&&v.delete(K)}),v.size===0){g(a);return}setTimeout(G,10)}Qe.get("KHR_parallel_shader_compile")!==null?G():setTimeout(G,10)})};let vn=null;function ti(a){vn&&vn(a)}function On(){Bt.stop()}function Bn(){Bt.start()}const Bt=new ua;Bt.setAnimationLoop(ti),typeof self<"u"&&Bt.setContext(self),this.setAnimationLoop=function(a){vn=a,Q.setAnimationLoop(a),a===null?Bt.stop():Bt.start()},Q.addEventListener("sessionstart",On),Q.addEventListener("sessionend",Bn),this.render=function(a,l){if(l!==void 0&&l.isCamera!==!0){ft("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(le===!0)return;const T=Q.enabled===!0&&Q.isPresenting===!0,v=h!==null&&(ee===null||T)&&h.begin(S,ee);if(a.matrixWorldAutoUpdate===!0&&a.updateMatrixWorld(),l.parent===null&&l.matrixWorldAutoUpdate===!0&&l.updateMatrixWorld(),Q.enabled===!0&&Q.isPresenting===!0&&(h===null||h.isCompositing()===!1)&&(Q.cameraAutoUpdate===!0&&Q.updateCamera(l),l=Q.getCamera()),a.isScene===!0&&a.onBeforeRender(S,a,l,ee),V=fe.get(a,W.length),V.init(l),W.push(V),dt.multiplyMatrices(l.projectionMatrix,l.matrixWorldInverse),Ve.setFromProjectionMatrix(dt,Pi,l.reversedDepth),Oe=this.localClippingEnabled,ye=ce.init(this.clippingPlanes,Oe),D=Be.get(a,F.length),D.init(),F.push(D),Q.enabled===!0&&Q.isPresenting===!0){const K=S.xr.getDepthSensingMesh();K!==null&&Sn(K,l,-1/0,S.sortObjects)}Sn(a,l,0,S.sortObjects),D.finish(),S.sortObjects===!0&&D.sort(rt,tt),Ye=Q.enabled===!1||Q.isPresenting===!1||Q.hasDepthSensing()===!1,Ye&&Re.addToRenderList(D,a),this.info.render.frame++,ye===!0&&ce.beginShadows();const g=V.state.shadowsArray;if(xe.render(g,a,l),ye===!0&&ce.endShadows(),this.info.autoReset===!0&&this.info.reset(),(v&&h.hasRenderPass())===!1){const K=D.opaque,H=D.transmissive;if(V.setupLights(),l.isArrayCamera){const Z=l.cameras;if(H.length>0)for(let re=0,ie=Z.length;re<ie;re++){const se=Z[re];Hn(K,H,a,se)}Ye&&Re.render(a);for(let re=0,ie=Z.length;re<ie;re++){const se=Z[re];Gn(D,a,se,se.viewport)}}else H.length>0&&Hn(K,H,a,l),Ye&&Re.render(a),Gn(D,a,l)}ee!==null&&X===0&&(y.updateMultisampleRenderTarget(ee),y.updateRenderTargetMipmap(ee)),v&&h.end(S),a.isScene===!0&&a.onAfterRender(S,a,l),k.resetDefaultState(),$=-1,ne=null,W.pop(),W.length>0?(V=W[W.length-1],ye===!0&&ce.setGlobalState(S.clippingPlanes,V.state.camera)):V=null,F.pop(),F.length>0?D=F[F.length-1]:D=null};function Sn(a,l,T,v){if(a.visible===!1)return;if(a.layers.test(l.layers)){if(a.isGroup)T=a.renderOrder;else if(a.isLOD)a.autoUpdate===!0&&a.update(l);else if(a.isLight)V.pushLight(a),a.castShadow&&V.pushShadow(a);else if(a.isSprite){if(!a.frustumCulled||Ve.intersectsSprite(a)){v&&Je.setFromMatrixPosition(a.matrixWorld).applyMatrix4(dt);const K=Ae.update(a),H=a.material;H.visible&&D.push(a,K,H,T,Je.z,null)}}else if((a.isMesh||a.isLine||a.isPoints)&&(!a.frustumCulled||Ve.intersectsObject(a))){const K=Ae.update(a),H=a.material;if(v&&(a.boundingSphere!==void 0?(a.boundingSphere===null&&a.computeBoundingSphere(),Je.copy(a.boundingSphere.center)):(K.boundingSphere===null&&K.computeBoundingSphere(),Je.copy(K.boundingSphere.center)),Je.applyMatrix4(a.matrixWorld).applyMatrix4(dt)),Array.isArray(H)){const Z=K.groups;for(let re=0,ie=Z.length;re<ie;re++){const se=Z[re],oe=H[se.materialIndex];oe&&oe.visible&&D.push(a,K,oe,T,Je.z,se)}}else H.visible&&D.push(a,K,H,T,Je.z,null)}}const G=a.children;for(let K=0,H=G.length;K<H;K++)Sn(G[K],l,T,v)}function Gn(a,l,T,v){const{opaque:g,transmissive:G,transparent:K}=a;V.setupLightsView(T),ye===!0&&ce.setGlobalState(S.clippingPlanes,T),v&&Pe.viewport(z.copy(v)),g.length>0&&ln(g,l,T),G.length>0&&ln(G,l,T),K.length>0&&ln(K,l,T),Pe.buffers.depth.setTest(!0),Pe.buffers.depth.setMask(!0),Pe.buffers.color.setMask(!0),Pe.setPolygonOffset(!1)}function Hn(a,l,T,v){if((T.isScene===!0?T.overrideMaterial:null)!==null)return;if(V.state.transmissionRenderTarget[v.id]===void 0){const oe=Qe.has("EXT_color_buffer_half_float")||Qe.has("EXT_color_buffer_float");V.state.transmissionRenderTarget[v.id]=new Ot(1,1,{generateMipmaps:!0,type:oe?bt:Wt,minFilter:dn,samples:Math.max(4,at.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:_t.workingColorSpace})}const G=V.state.transmissionRenderTarget[v.id],K=v.viewport||z;G.setSize(K.z*S.transmissionResolutionScale,K.w*S.transmissionResolutionScale);const H=S.getRenderTarget(),Z=S.getActiveCubeFace(),re=S.getActiveMipmapLevel();S.setRenderTarget(G),S.getClearColor(he),Ce=S.getClearAlpha(),Ce<1&&S.setClearColor(16777215,.5),S.clear(),Ye&&Re.render(T);const ie=S.toneMapping;S.toneMapping=Xt;const se=v.viewport;if(v.viewport!==void 0&&(v.viewport=void 0),V.setupLightsView(v),ye===!0&&ce.setGlobalState(S.clippingPlanes,v),ln(a,T,v),y.updateMultisampleRenderTarget(G),y.updateRenderTargetMipmap(G),Qe.has("WEBGL_multisampled_render_to_texture")===!1){let oe=!1;for(let we=0,Ge=l.length;we<Ge;we++){const ze=l[we],{object:De,geometry:Ue,material:ve,group:je}=ze;if(ve.side===Kt&&De.layers.test(v.layers)){const Le=ve.side;ve.side=Ct,ve.needsUpdate=!0,En(De,T,v,Ue,ve,je),ve.side=Le,ve.needsUpdate=!0,oe=!0}}oe===!0&&(y.updateMultisampleRenderTarget(G),y.updateRenderTargetMipmap(G))}S.setRenderTarget(H,Z,re),S.setClearColor(he,Ce),se!==void 0&&(v.viewport=se),S.toneMapping=ie}function ln(a,l,T){const v=l.isScene===!0?l.overrideMaterial:null;for(let g=0,G=a.length;g<G;g++){const K=a[g],{object:H,geometry:Z,group:re}=K;let ie=K.material;ie.allowOverride===!0&&v!==null&&(ie=v),H.layers.test(T.layers)&&En(H,l,T,Z,ie,re)}}function En(a,l,T,v,g,G){a.onBeforeRender(S,l,T,v,g,G),a.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,a.matrixWorld),a.normalMatrix.getNormalMatrix(a.modelViewMatrix),g.onBeforeRender(S,l,T,v,a,G),g.transparent===!0&&g.side===Kt&&g.forceSinglePass===!1?(g.side=Ct,g.needsUpdate=!0,S.renderBufferDirect(T,l,v,g,a,G),g.side=Ln,g.needsUpdate=!0,S.renderBufferDirect(T,l,v,g,a,G),g.side=Kt):S.renderBufferDirect(T,l,v,g,a,G),a.onAfterRender(S,l,T,v,g,G)}function tn(a,l,T){l.isScene!==!0&&(l=it);const v=o.get(a),g=V.state.lights,G=V.state.shadowsArray,K=g.state.version,H=me.getParameters(a,g.state,G,l,T),Z=me.getProgramCacheKey(H);let re=v.programs;v.environment=a.isMeshStandardMaterial||a.isMeshLambertMaterial||a.isMeshPhongMaterial?l.environment:null,v.fog=l.fog;const ie=a.isMeshStandardMaterial||a.isMeshLambertMaterial&&!a.envMap||a.isMeshPhongMaterial&&!a.envMap;v.envMap=te.get(a.envMap||v.environment,ie),v.envMapRotation=v.environment!==null&&a.envMap===null?l.environmentRotation:a.envMapRotation,re===void 0&&(a.addEventListener("dispose",nt),re=new Map,v.programs=re);let se=re.get(Z);if(se!==void 0){if(v.currentProgram===se&&v.lightsStateVersion===K)return Gt(a,H),se}else H.uniforms=me.getUniforms(a),a.onBeforeCompile(H,S),se=me.acquireProgram(H,Z),re.set(Z,se),v.uniforms=H.uniforms;const oe=v.uniforms;return(!a.isShaderMaterial&&!a.isRawShaderMaterial||a.clipping===!0)&&(oe.clippingPlanes=ce.uniform),Gt(a,H),v.needsLights=u(a),v.lightsStateVersion=K,v.needsLights&&(oe.ambientLightColor.value=g.state.ambient,oe.lightProbe.value=g.state.probe,oe.directionalLights.value=g.state.directional,oe.directionalLightShadows.value=g.state.directionalShadow,oe.spotLights.value=g.state.spot,oe.spotLightShadows.value=g.state.spotShadow,oe.rectAreaLights.value=g.state.rectArea,oe.ltc_1.value=g.state.rectAreaLTC1,oe.ltc_2.value=g.state.rectAreaLTC2,oe.pointLights.value=g.state.point,oe.pointLightShadows.value=g.state.pointShadow,oe.hemisphereLights.value=g.state.hemi,oe.directionalShadowMatrix.value=g.state.directionalShadowMatrix,oe.spotLightMatrix.value=g.state.spotLightMatrix,oe.spotLightMap.value=g.state.spotLightMap,oe.pointShadowMatrix.value=g.state.pointShadowMatrix),v.currentProgram=se,v.uniformsList=null,se}function Vn(a){if(a.uniformsList===null){const l=a.currentProgram.getUniforms();a.uniformsList=Kn.seqWithValue(l.seq,a.uniforms)}return a.uniformsList}function Gt(a,l){const T=o.get(a);T.outputColorSpace=l.outputColorSpace,T.batching=l.batching,T.batchingColor=l.batchingColor,T.instancing=l.instancing,T.instancingColor=l.instancingColor,T.instancingMorph=l.instancingMorph,T.skinning=l.skinning,T.morphTargets=l.morphTargets,T.morphNormals=l.morphNormals,T.morphColors=l.morphColors,T.morphTargetsCount=l.morphTargetsCount,T.numClippingPlanes=l.numClippingPlanes,T.numIntersection=l.numClipIntersection,T.vertexAlphas=l.vertexAlphas,T.vertexTangents=l.vertexTangents,T.toneMapping=l.toneMapping}function Ht(a,l,T,v,g){l.isScene!==!0&&(l=it),y.resetTextureUnits();const G=l.fog,K=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?l.environment:null,H=ee===null?S.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:yt,Z=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,re=te.get(v.envMap||K,Z),ie=v.vertexColors===!0&&!!T.attributes.color&&T.attributes.color.itemSize===4,se=!!T.attributes.tangent&&(!!v.normalMap||v.anisotropy>0),oe=!!T.morphAttributes.position,we=!!T.morphAttributes.normal,Ge=!!T.morphAttributes.color;let ze=Xt;v.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(ze=S.toneMapping);const De=T.morphAttributes.position||T.morphAttributes.normal||T.morphAttributes.color,Ue=De!==void 0?De.length:0,ve=o.get(v),je=V.state.lights;if(ye===!0&&(Oe===!0||a!==ne)){const St=a===ne&&v.id===$;ce.setState(v,a,St)}let Le=!1;v.version===ve.__version?(ve.needsLights&&ve.lightsStateVersion!==je.state.version||ve.outputColorSpace!==H||g.isBatchedMesh&&ve.batching===!1||!g.isBatchedMesh&&ve.batching===!0||g.isBatchedMesh&&ve.batchingColor===!0&&g.colorTexture===null||g.isBatchedMesh&&ve.batchingColor===!1&&g.colorTexture!==null||g.isInstancedMesh&&ve.instancing===!1||!g.isInstancedMesh&&ve.instancing===!0||g.isSkinnedMesh&&ve.skinning===!1||!g.isSkinnedMesh&&ve.skinning===!0||g.isInstancedMesh&&ve.instancingColor===!0&&g.instanceColor===null||g.isInstancedMesh&&ve.instancingColor===!1&&g.instanceColor!==null||g.isInstancedMesh&&ve.instancingMorph===!0&&g.morphTexture===null||g.isInstancedMesh&&ve.instancingMorph===!1&&g.morphTexture!==null||ve.envMap!==re||v.fog===!0&&ve.fog!==G||ve.numClippingPlanes!==void 0&&(ve.numClippingPlanes!==ce.numPlanes||ve.numIntersection!==ce.numIntersection)||ve.vertexAlphas!==ie||ve.vertexTangents!==se||ve.morphTargets!==oe||ve.morphNormals!==we||ve.morphColors!==Ge||ve.toneMapping!==ze||ve.morphTargetsCount!==Ue)&&(Le=!0):(Le=!0,ve.__version=v.version);let We=ve.currentProgram;Le===!0&&(We=tn(v,l,g));let $e=!1,Et=!1,Pt=!1;const Ze=We.getUniforms(),mt=ve.uniforms;if(Pe.useProgram(We.program)&&($e=!0,Et=!0,Pt=!0),v.id!==$&&($=v.id,Et=!0),$e||ne!==a){Pe.buffers.depth.getReversed()&&a.reversedDepth!==!0&&(a._reversedDepth=!0,a.updateProjectionMatrix()),Ze.setValue(C,"projectionMatrix",a.projectionMatrix),Ze.setValue(C,"viewMatrix",a.matrixWorldInverse);const Qt=Ze.map.cameraPosition;Qt!==void 0&&Qt.setValue(C,Ke.setFromMatrixPosition(a.matrixWorld)),at.logarithmicDepthBuffer&&Ze.setValue(C,"logDepthBufFC",2/(Math.log(a.far+1)/Math.LN2)),(v.isMeshPhongMaterial||v.isMeshToonMaterial||v.isMeshLambertMaterial||v.isMeshBasicMaterial||v.isMeshStandardMaterial||v.isShaderMaterial)&&Ze.setValue(C,"isOrthographic",a.isOrthographicCamera===!0),ne!==a&&(ne=a,Et=!0,Pt=!0)}if(ve.needsLights&&(je.state.directionalShadowMap.length>0&&Ze.setValue(C,"directionalShadowMap",je.state.directionalShadowMap,y),je.state.spotShadowMap.length>0&&Ze.setValue(C,"spotShadowMap",je.state.spotShadowMap,y),je.state.pointShadowMap.length>0&&Ze.setValue(C,"pointShadowMap",je.state.pointShadowMap,y)),g.isSkinnedMesh){Ze.setOptional(C,g,"bindMatrix"),Ze.setOptional(C,g,"bindMatrixInverse");const St=g.skeleton;St&&(St.boneTexture===null&&St.computeBoneTexture(),Ze.setValue(C,"boneTexture",St.boneTexture,y))}g.isBatchedMesh&&(Ze.setOptional(C,g,"batchingTexture"),Ze.setValue(C,"batchingTexture",g._matricesTexture,y),Ze.setOptional(C,g,"batchingIdTexture"),Ze.setValue(C,"batchingIdTexture",g._indirectTexture,y),Ze.setOptional(C,g,"batchingColorTexture"),g._colorsTexture!==null&&Ze.setValue(C,"batchingColorTexture",g._colorsTexture,y));const $t=T.morphAttributes;if(($t.position!==void 0||$t.normal!==void 0||$t.color!==void 0)&&Se.update(g,T,We),(Et||ve.receiveShadow!==g.receiveShadow)&&(ve.receiveShadow=g.receiveShadow,Ze.setValue(C,"receiveShadow",g.receiveShadow)),(v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial)&&v.envMap===null&&l.environment!==null&&(mt.envMapIntensity.value=l.environmentIntensity),mt.dfgLUT!==void 0&&(mt.dfgLUT.value=yu()),Et&&(Ze.setValue(C,"toneMappingExposure",S.toneMappingExposure),ve.needsLights&&r(mt,Pt),G&&v.fog===!0&&Ie.refreshFogUniforms(mt,G),Ie.refreshMaterialUniforms(mt,v,He,Me,V.state.transmissionRenderTarget[a.id]),Kn.upload(C,Vn(ve),mt,y)),v.isShaderMaterial&&v.uniformsNeedUpdate===!0&&(Kn.upload(C,Vn(ve),mt,y),v.uniformsNeedUpdate=!1),v.isSpriteMaterial&&Ze.setValue(C,"center",g.center),Ze.setValue(C,"modelViewMatrix",g.modelViewMatrix),Ze.setValue(C,"normalMatrix",g.normalMatrix),Ze.setValue(C,"modelMatrix",g.matrixWorld),v.isShaderMaterial||v.isRawShaderMaterial){const St=v.uniformsGroups;for(let Qt=0,cn=St.length;Qt<cn;Qt++){const bi=St[Qt];Te.update(bi,We),Te.bind(bi,We)}}return We}function r(a,l){a.ambientLightColor.needsUpdate=l,a.lightProbe.needsUpdate=l,a.directionalLights.needsUpdate=l,a.directionalLightShadows.needsUpdate=l,a.pointLights.needsUpdate=l,a.pointLightShadows.needsUpdate=l,a.spotLights.needsUpdate=l,a.spotLightShadows.needsUpdate=l,a.rectAreaLights.needsUpdate=l,a.hemisphereLights.needsUpdate=l}function u(a){return a.isMeshLambertMaterial||a.isMeshToonMaterial||a.isMeshPhongMaterial||a.isMeshStandardMaterial||a.isShadowMaterial||a.isShaderMaterial&&a.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return X},this.getRenderTarget=function(){return ee},this.setRenderTargetTextures=function(a,l,T){const v=o.get(a);v.__autoAllocateDepthBuffer=a.resolveDepthBuffer===!1,v.__autoAllocateDepthBuffer===!1&&(v.__useRenderToTexture=!1),o.get(a.texture).__webglTexture=l,o.get(a.depthTexture).__webglTexture=v.__autoAllocateDepthBuffer?void 0:T,v.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(a,l){const T=o.get(a);T.__webglFramebuffer=l,T.__useDefaultFramebuffer=l===void 0};const E=C.createFramebuffer();this.setRenderTarget=function(a,l=0,T=0){ee=a,I=l,X=T;let v=null,g=!1,G=!1;if(a){const H=o.get(a);if(H.__useDefaultFramebuffer!==void 0){Pe.bindFramebuffer(C.FRAMEBUFFER,H.__webglFramebuffer),z.copy(a.viewport),Y.copy(a.scissor),_e=a.scissorTest,Pe.viewport(z),Pe.scissor(Y),Pe.setScissorTest(_e),$=-1;return}else if(H.__webglFramebuffer===void 0)y.setupRenderTarget(a);else if(H.__hasExternalTextures)y.rebindTextures(a,o.get(a.texture).__webglTexture,o.get(a.depthTexture).__webglTexture);else if(a.depthBuffer){const ie=a.depthTexture;if(H.__boundDepthTexture!==ie){if(ie!==null&&o.has(ie)&&(a.width!==ie.image.width||a.height!==ie.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");y.setupDepthRenderbuffer(a)}}const Z=a.texture;(Z.isData3DTexture||Z.isDataArrayTexture||Z.isCompressedArrayTexture)&&(G=!0);const re=o.get(a).__webglFramebuffer;a.isWebGLCubeRenderTarget?(Array.isArray(re[l])?v=re[l][T]:v=re[l],g=!0):a.samples>0&&y.useMultisampledRTT(a)===!1?v=o.get(a).__webglMultisampledFramebuffer:Array.isArray(re)?v=re[T]:v=re,z.copy(a.viewport),Y.copy(a.scissor),_e=a.scissorTest}else z.copy(q).multiplyScalar(He).floor(),Y.copy(ue).multiplyScalar(He).floor(),_e=pe;if(T!==0&&(v=E),Pe.bindFramebuffer(C.FRAMEBUFFER,v)&&Pe.drawBuffers(a,v),Pe.viewport(z),Pe.scissor(Y),Pe.setScissorTest(_e),g){const H=o.get(a.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+l,H.__webglTexture,T)}else if(G){const H=l;for(let Z=0;Z<a.textures.length;Z++){const re=o.get(a.textures[Z]);C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0+Z,re.__webglTexture,T,H)}}else if(a!==null&&T!==0){const H=o.get(a.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,H.__webglTexture,T)}$=-1},this.readRenderTargetPixels=function(a,l,T,v,g,G,K,H=0){if(!(a&&a.isWebGLRenderTarget)){ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Z=o.get(a).__webglFramebuffer;if(a.isWebGLCubeRenderTarget&&K!==void 0&&(Z=Z[K]),Z){Pe.bindFramebuffer(C.FRAMEBUFFER,Z);try{const re=a.textures[H],ie=re.format,se=re.type;if(a.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+H),!at.textureFormatReadable(ie)){ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!at.textureTypeReadable(se)){ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}l>=0&&l<=a.width-v&&T>=0&&T<=a.height-g&&C.readPixels(l,T,v,g,ge.convert(ie),ge.convert(se),G)}finally{const re=ee!==null?o.get(ee).__webglFramebuffer:null;Pe.bindFramebuffer(C.FRAMEBUFFER,re)}}},this.readRenderTargetPixelsAsync=async function(a,l,T,v,g,G,K,H=0){if(!(a&&a.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Z=o.get(a).__webglFramebuffer;if(a.isWebGLCubeRenderTarget&&K!==void 0&&(Z=Z[K]),Z)if(l>=0&&l<=a.width-v&&T>=0&&T<=a.height-g){Pe.bindFramebuffer(C.FRAMEBUFFER,Z);const re=a.textures[H],ie=re.format,se=re.type;if(a.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+H),!at.textureFormatReadable(ie))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!at.textureTypeReadable(se))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const oe=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,oe),C.bufferData(C.PIXEL_PACK_BUFFER,G.byteLength,C.STREAM_READ),C.readPixels(l,T,v,g,ge.convert(ie),ge.convert(se),0);const we=ee!==null?o.get(ee).__webglFramebuffer:null;Pe.bindFramebuffer(C.FRAMEBUFFER,we);const Ge=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await Ca(C,Ge,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,oe),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,G),C.deleteBuffer(oe),C.deleteSync(Ge),G}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(a,l=null,T=0){const v=Math.pow(2,-T),g=Math.floor(a.image.width*v),G=Math.floor(a.image.height*v),K=l!==null?l.x:0,H=l!==null?l.y:0;y.setTexture2D(a,0),C.copyTexSubImage2D(C.TEXTURE_2D,T,0,0,K,H,g,G),Pe.unbindTexture()};const O=C.createFramebuffer(),j=C.createFramebuffer();this.copyTextureToTexture=function(a,l,T=null,v=null,g=0,G=0){let K,H,Z,re,ie,se,oe,we,Ge;const ze=a.isCompressedTexture?a.mipmaps[G]:a.image;if(T!==null)K=T.max.x-T.min.x,H=T.max.y-T.min.y,Z=T.isBox3?T.max.z-T.min.z:1,re=T.min.x,ie=T.min.y,se=T.isBox3?T.min.z:0;else{const mt=Math.pow(2,-g);K=Math.floor(ze.width*mt),H=Math.floor(ze.height*mt),a.isDataArrayTexture?Z=ze.depth:a.isData3DTexture?Z=Math.floor(ze.depth*mt):Z=1,re=0,ie=0,se=0}v!==null?(oe=v.x,we=v.y,Ge=v.z):(oe=0,we=0,Ge=0);const De=ge.convert(l.format),Ue=ge.convert(l.type);let ve;l.isData3DTexture?(y.setTexture3D(l,0),ve=C.TEXTURE_3D):l.isDataArrayTexture||l.isCompressedArrayTexture?(y.setTexture2DArray(l,0),ve=C.TEXTURE_2D_ARRAY):(y.setTexture2D(l,0),ve=C.TEXTURE_2D),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,l.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,l.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,l.unpackAlignment);const je=C.getParameter(C.UNPACK_ROW_LENGTH),Le=C.getParameter(C.UNPACK_IMAGE_HEIGHT),We=C.getParameter(C.UNPACK_SKIP_PIXELS),$e=C.getParameter(C.UNPACK_SKIP_ROWS),Et=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,ze.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,ze.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,re),C.pixelStorei(C.UNPACK_SKIP_ROWS,ie),C.pixelStorei(C.UNPACK_SKIP_IMAGES,se);const Pt=a.isDataArrayTexture||a.isData3DTexture,Ze=l.isDataArrayTexture||l.isData3DTexture;if(a.isDepthTexture){const mt=o.get(a),$t=o.get(l),St=o.get(mt.__renderTarget),Qt=o.get($t.__renderTarget);Pe.bindFramebuffer(C.READ_FRAMEBUFFER,St.__webglFramebuffer),Pe.bindFramebuffer(C.DRAW_FRAMEBUFFER,Qt.__webglFramebuffer);for(let cn=0;cn<Z;cn++)Pt&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,o.get(a).__webglTexture,g,se+cn),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,o.get(l).__webglTexture,G,Ge+cn)),C.blitFramebuffer(re,ie,K,H,oe,we,K,H,C.DEPTH_BUFFER_BIT,C.NEAREST);Pe.bindFramebuffer(C.READ_FRAMEBUFFER,null),Pe.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(g!==0||a.isRenderTargetTexture||o.has(a)){const mt=o.get(a),$t=o.get(l);Pe.bindFramebuffer(C.READ_FRAMEBUFFER,O),Pe.bindFramebuffer(C.DRAW_FRAMEBUFFER,j);for(let St=0;St<Z;St++)Pt?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,mt.__webglTexture,g,se+St):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,mt.__webglTexture,g),Ze?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,$t.__webglTexture,G,Ge+St):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,$t.__webglTexture,G),g!==0?C.blitFramebuffer(re,ie,K,H,oe,we,K,H,C.COLOR_BUFFER_BIT,C.NEAREST):Ze?C.copyTexSubImage3D(ve,G,oe,we,Ge+St,re,ie,K,H):C.copyTexSubImage2D(ve,G,oe,we,re,ie,K,H);Pe.bindFramebuffer(C.READ_FRAMEBUFFER,null),Pe.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else Ze?a.isDataTexture||a.isData3DTexture?C.texSubImage3D(ve,G,oe,we,Ge,K,H,Z,De,Ue,ze.data):l.isCompressedArrayTexture?C.compressedTexSubImage3D(ve,G,oe,we,Ge,K,H,Z,De,ze.data):C.texSubImage3D(ve,G,oe,we,Ge,K,H,Z,De,Ue,ze):a.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,G,oe,we,K,H,De,Ue,ze.data):a.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,G,oe,we,ze.width,ze.height,De,ze.data):C.texSubImage2D(C.TEXTURE_2D,G,oe,we,K,H,De,Ue,ze);C.pixelStorei(C.UNPACK_ROW_LENGTH,je),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Le),C.pixelStorei(C.UNPACK_SKIP_PIXELS,We),C.pixelStorei(C.UNPACK_SKIP_ROWS,$e),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Et),G===0&&l.generateMipmaps&&C.generateMipmap(ve),Pe.unbindTexture()},this.initRenderTarget=function(a){o.get(a).__webglFramebuffer===void 0&&y.setupRenderTarget(a)},this.initTexture=function(a){a.isCubeTexture?y.setTextureCube(a,0):a.isData3DTexture?y.setTexture3D(a,0):a.isDataArrayTexture||a.isCompressedArrayTexture?y.setTexture2DArray(a,0):y.setTexture2D(a,0),Pe.unbindTexture()},this.resetState=function(){I=0,X=0,ee=null,Pe.reset(),k.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(n){this._outputColorSpace=n;const t=this.getContext();t.drawingBufferColorSpace=_t._getDrawingBufferColorSpace(n),t.unpackColorSpace=_t._getUnpackColorSpace()}}function ju(e,n=!1){const t=e[0].index!==null,i=new Set(Object.keys(e[0].attributes)),c=new Set(Object.keys(e[0].morphAttributes)),s={},p={},M=e[0].morphTargetsRelative,N=new Nn;let b=0;for(let U=0;U<e.length;++U){const A=e[U];let m=0;if(t!==(A.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+U+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const x in A.attributes){if(!i.has(x))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+U+'. All geometries must have compatible attributes; make sure "'+x+'" attribute exists among all geometries, or in none of them.'),null;s[x]===void 0&&(s[x]=[]),s[x].push(A.attributes[x]),m++}if(m!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+U+". Make sure all geometries have the same number of attributes."),null;if(M!==A.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+U+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const x in A.morphAttributes){if(!c.has(x))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+U+".  .morphAttributes must be consistent throughout all geometries."),null;p[x]===void 0&&(p[x]=[]),p[x].push(A.morphAttributes[x])}if(n){let x;if(t)x=A.index.count;else if(A.attributes.position!==void 0)x=A.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+U+". The geometry must have either an index or a position attribute"),null;N.addGroup(b,x,U),b+=x}}if(t){let U=0;const A=[];for(let m=0;m<e.length;++m){const x=e[m].index;for(let w=0;w<x.count;++w)A.push(x.getX(w)+U);U+=e[m].attributes.position.count}N.setIndex(A)}for(const U in s){const A=Gr(s[U]);if(!A)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+U+" attribute."),null;N.setAttribute(U,A)}for(const U in p){const A=p[U][0].length;if(A===0)break;N.morphAttributes=N.morphAttributes||{},N.morphAttributes[U]=[];for(let m=0;m<A;++m){const x=[];for(let B=0;B<p[U].length;++B)x.push(p[U][B][m]);const w=Gr(x);if(!w)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+U+" morphAttribute."),null;N.morphAttributes[U].push(w)}}return N}function Gr(e){let n,t,i,c=-1,s=0;for(let b=0;b<e.length;++b){const U=e[b];if(n===void 0&&(n=U.array.constructor),n!==U.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=U.itemSize),t!==U.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=U.normalized),i!==U.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(c===-1&&(c=U.gpuType),c!==U.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=U.count*t}const p=new n(s),M=new wn(p,t,i);let N=0;for(let b=0;b<e.length;++b){const U=e[b];if(U.isInterleavedBufferAttribute){const A=N/t;for(let m=0,x=U.count;m<x;m++)for(let w=0;w<t;w++){const B=U.getComponent(m,w);M.setComponent(m+A,w,B)}}else p.set(U.array,N);N+=U.count*t}return c!==void 0&&(M.gpuType=c),M}const An=new Xe;function wt(e,n,t,i,c,s){const p=2*Math.PI*c/4,M=Math.max(s-2*c,0),N=Math.PI/4;An.copy(n),An[i]=0,An.normalize();const b=.5*p/(p+M),U=1-An.angleTo(e)/N;return Math.sign(An[t])===1?U*b:M/(p+M)+b+b*(1-U)}class ga extends Jn{constructor(n=1,t=1,i=1,c=2,s=.1){const p=c*2+1;if(s=Math.min(n/2,t/2,i/2,s),super(1,1,1,p,p,p),this.type="RoundedBoxGeometry",this.parameters={width:n,height:t,depth:i,segments:c,radius:s},p===1)return;const M=this.toNonIndexed();this.index=null,this.attributes.position=M.attributes.position,this.attributes.normal=M.attributes.normal,this.attributes.uv=M.attributes.uv;const N=new Xe,b=new Xe,U=new Xe(n,t,i).divideScalar(2).subScalar(s),A=this.attributes.position.array,m=this.attributes.normal.array,x=this.attributes.uv.array,w=A.length/6,B=new Xe,d=.5/p;for(let f=0,R=0;f<A.length;f+=3,R+=2)switch(N.fromArray(A,f),b.copy(N),b.x-=Math.sign(b.x)*d,b.y-=Math.sign(b.y)*d,b.z-=Math.sign(b.z)*d,b.normalize(),A[f+0]=U.x*Math.sign(N.x)+b.x*s,A[f+1]=U.y*Math.sign(N.y)+b.y*s,A[f+2]=U.z*Math.sign(N.z)+b.z*s,m[f+0]=b.x,m[f+1]=b.y,m[f+2]=b.z,Math.floor(f/w)){case 0:B.set(1,0,0),x[R+0]=wt(B,b,"z","y",s,i),x[R+1]=1-wt(B,b,"y","z",s,t);break;case 1:B.set(-1,0,0),x[R+0]=1-wt(B,b,"z","y",s,i),x[R+1]=1-wt(B,b,"y","z",s,t);break;case 2:B.set(0,1,0),x[R+0]=1-wt(B,b,"x","z",s,n),x[R+1]=wt(B,b,"z","x",s,i);break;case 3:B.set(0,-1,0),x[R+0]=1-wt(B,b,"x","z",s,n),x[R+1]=1-wt(B,b,"z","x",s,i);break;case 4:B.set(0,0,1),x[R+0]=1-wt(B,b,"x","y",s,n),x[R+1]=1-wt(B,b,"y","x",s,t);break;case 5:B.set(0,0,-1),x[R+0]=wt(B,b,"x","y",s,n),x[R+1]=1-wt(B,b,"y","x",s,t);break}}static fromJSON(n){return new ga(n.width,n.height,n.depth,n.segments,n.radius)}}/*!
fflate - fast JavaScript compression/decompression
<https://101arrowz.github.io/fflate>
Licensed under MIT. https://github.com/101arrowz/fflate/blob/master/LICENSE
version 0.8.2
*/var Ut=Uint8Array,hn=Uint16Array,Fu=Int32Array,va=new Ut([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Sa=new Ut([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),Ou=new Ut([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Ea=function(e,n){for(var t=new hn(31),i=0;i<31;++i)t[i]=n+=1<<e[i-1];for(var c=new Fu(t[30]),i=1;i<30;++i)for(var s=t[i];s<t[i+1];++s)c[s]=s-t[i]<<5|i;return{b:t,r:c}},xa=Ea(va,2),Ma=xa.b,Bu=xa.r;Ma[28]=258,Bu[258]=28;var Gu=Ea(Sa,0),Hu=Gu.b,Mi=new hn(32768);for(var ut=0;ut<32768;++ut){var Jt=(ut&43690)>>1|(ut&21845)<<1;Jt=(Jt&52428)>>2|(Jt&13107)<<2,Jt=(Jt&61680)>>4|(Jt&3855)<<4,Mi[ut]=((Jt&65280)>>8|(Jt&255)<<8)>>1}var Un=(function(e,n,t){for(var i=e.length,c=0,s=new hn(n);c<i;++c)e[c]&&++s[e[c]-1];var p=new hn(n);for(c=1;c<n;++c)p[c]=p[c-1]+s[c-1]<<1;var M;if(t){M=new hn(1<<n);var N=15-n;for(c=0;c<i;++c)if(e[c])for(var b=c<<4|e[c],U=n-e[c],A=p[e[c]-1]++<<U,m=A|(1<<U)-1;A<=m;++A)M[Mi[A]>>N]=b}else for(M=new hn(i),c=0;c<i;++c)e[c]&&(M[c]=Mi[p[e[c]-1]++]>>15-e[c]);return M}),yn=new Ut(288);for(var ut=0;ut<144;++ut)yn[ut]=8;for(var ut=144;ut<256;++ut)yn[ut]=9;for(var ut=256;ut<280;++ut)yn[ut]=7;for(var ut=280;ut<288;++ut)yn[ut]=8;var Ta=new Ut(32);for(var ut=0;ut<32;++ut)Ta[ut]=5;var Vu=Un(yn,9,1),ku=Un(Ta,5,1),_i=function(e){for(var n=e[0],t=1;t<e.length;++t)e[t]>n&&(n=e[t]);return n},It=function(e,n,t){var i=n/8|0;return(e[i]|e[i+1]<<8)>>(n&7)&t},gi=function(e,n){var t=n/8|0;return(e[t]|e[t+1]<<8|e[t+2]<<16)>>(n&7)},Wu=function(e){return(e+7)/8|0},zu=function(e,n,t){return(t==null||t>e.length)&&(t=e.length),new Ut(e.subarray(n,t))},Xu=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],Nt=function(e,n,t){var i=new Error(n||Xu[e]);if(i.code=e,Error.captureStackTrace&&Error.captureStackTrace(i,Nt),!t)throw i;return i},Yu=function(e,n,t,i){var c=e.length,s=0;if(!c||n.f&&!n.l)return t||new Ut(0);var p=!t,M=p||n.i!=2,N=n.i;p&&(t=new Ut(c*3));var b=function(Oe){var dt=t.length;if(Oe>dt){var Ke=new Ut(Math.max(dt*2,Oe));Ke.set(t),t=Ke}},U=n.f||0,A=n.p||0,m=n.b||0,x=n.l,w=n.d,B=n.m,d=n.n,f=c*8;do{if(!x){U=It(e,A,1);var R=It(e,A+1,3);if(A+=3,R)if(R==1)x=Vu,w=ku,B=9,d=5;else if(R==2){var F=It(e,A,31)+257,W=It(e,A+10,15)+4,h=F+It(e,A+5,31)+1;A+=14;for(var S=new Ut(h),le=new Ut(19),I=0;I<W;++I)le[Ou[I]]=It(e,A+I*3,7);A+=W*3;for(var X=_i(le),ee=(1<<X)-1,$=Un(le,X,1),I=0;I<h;){var ne=$[It(e,A,ee)];A+=ne&15;var L=ne>>4;if(L<16)S[I++]=L;else{var z=0,Y=0;for(L==16?(Y=3+It(e,A,3),A+=2,z=S[I-1]):L==17?(Y=3+It(e,A,7),A+=3):L==18&&(Y=11+It(e,A,127),A+=7);Y--;)S[I++]=z}}var _e=S.subarray(0,F),he=S.subarray(F);B=_i(_e),d=_i(he),x=Un(_e,B,1),w=Un(he,d,1)}else Nt(1);else{var L=Wu(A)+4,D=e[L-4]|e[L-3]<<8,V=L+D;if(V>c){N&&Nt(0);break}M&&b(m+D),t.set(e.subarray(L,V),m),n.b=m+=D,n.p=A=V*8,n.f=U;continue}if(A>f){N&&Nt(0);break}}M&&b(m+131072);for(var Ce=(1<<B)-1,Ne=(1<<d)-1,Me=A;;Me=A){var z=x[gi(e,A)&Ce],He=z>>4;if(A+=z&15,A>f){N&&Nt(0);break}if(z||Nt(2),He<256)t[m++]=He;else if(He==256){Me=A,x=null;break}else{var rt=He-254;if(He>264){var I=He-257,tt=va[I];rt=It(e,A,(1<<tt)-1)+Ma[I],A+=tt}var q=w[gi(e,A)&Ne],ue=q>>4;q||Nt(3),A+=q&15;var he=Hu[ue];if(ue>3){var tt=Sa[ue];he+=gi(e,A)&(1<<tt)-1,A+=tt}if(A>f){N&&Nt(0);break}M&&b(m+131072);var pe=m+rt;if(m<he){var Ve=s-he,ye=Math.min(he,pe);for(Ve+m<0&&Nt(3);m<ye;++m)t[m]=i[Ve+m]}for(;m<pe;++m)t[m]=t[m-he]}}n.l=x,n.p=Me,n.b=m,n.f=U,x&&(U=1,n.m=B,n.d=w,n.n=d)}while(!U);return m!=t.length&&p?zu(t,0,m):t.subarray(0,m)},qu=new Ut(0),Ku=function(e,n){return((e[0]&15)!=8||e[0]>>4>7||(e[0]<<8|e[1])%31)&&Nt(6,"invalid zlib data"),(e[1]>>5&1)==1&&Nt(6,"invalid zlib data: "+(e[1]&32?"need":"unexpected")+" dictionary"),(e[1]>>3&4)+2};function Xn(e,n){return Yu(e.subarray(Ku(e),-4),{i:2},n,n)}var Zu=typeof TextDecoder<"u"&&new TextDecoder,$u=0;try{Zu.decode(qu,{stream:!0}),$u=1}catch{}class ed extends ko{constructor(n){super(n),this.type=bt,this.outputFormat=Mt}parse(n){const S=Math.pow(2.7182818,2.2);function le(r,u){let E=0;for(let j=0;j<65536;++j)(j==0||r[j>>3]&1<<(j&7))&&(u[E++]=j);const O=E-1;for(;E<65536;)u[E++]=0;return O}function I(r){for(let u=0;u<16384;u++)r[u]={},r[u].len=0,r[u].lit=0,r[u].p=null}const X={l:0,c:0,lc:0};function ee(r,u,E,O,j){for(;E<r;)u=u<<8|Re(O,j),E+=8;E-=r,X.l=u>>E&(1<<r)-1,X.c=u,X.lc=E}const $=new Array(59);function ne(r){for(let E=0;E<=58;++E)$[E]=0;for(let E=0;E<65537;++E)$[r[E]]+=1;let u=0;for(let E=58;E>0;--E){const O=u+$[E]>>1;$[E]=u,u=O}for(let E=0;E<65537;++E){const O=r[E];O>0&&(r[E]=O|$[O]++<<6)}}function z(r,u,E,O,j,a){const l=u;let T=0,v=0;for(;O<=j;O++){if(l.value-u.value>E)return!1;ee(6,T,v,r,l);const g=X.l;if(T=X.c,v=X.lc,a[O]=g,g==63){if(l.value-u.value>E)throw new Error("Something wrong with hufUnpackEncTable");ee(8,T,v,r,l);let G=X.l+6;if(T=X.c,v=X.lc,O+G>j+1)throw new Error("Something wrong with hufUnpackEncTable");for(;G--;)a[O++]=0;O--}else if(g>=59){let G=g-59+2;if(O+G>j+1)throw new Error("Something wrong with hufUnpackEncTable");for(;G--;)a[O++]=0;O--}}ne(a)}function Y(r){return r&63}function _e(r){return r>>6}function he(r,u,E,O){for(;u<=E;u++){const j=_e(r[u]),a=Y(r[u]);if(j>>a)throw new Error("Invalid table entry");if(a>14){const l=O[j>>a-14];if(l.len)throw new Error("Invalid table entry");if(l.lit++,l.p){const T=l.p;l.p=new Array(l.lit);for(let v=0;v<l.lit-1;++v)l.p[v]=T[v]}else l.p=new Array(1);l.p[l.lit-1]=u}else if(a){let l=0;for(let T=1<<14-a;T>0;T--){const v=O[(j<<14-a)+l];if(v.len||v.p)throw new Error("Invalid table entry");v.len=a,v.lit=u,l++}}}return!0}const Ce={c:0,lc:0};function Ne(r,u,E,O){r=r<<8|Re(E,O),u+=8,Ce.c=r,Ce.lc=u}const Me={c:0,lc:0};function He(r,u,E,O,j,a,l,T,v){if(r==u){O<8&&(Ne(E,O,j,a),E=Ce.c,O=Ce.lc),O-=8;let g=E>>O;if(g=new Uint8Array([g])[0],T.value+g>v)return!1;const G=l[T.value-1];for(;g-- >0;)l[T.value++]=G}else if(T.value<v)l[T.value++]=r;else return!1;Me.c=E,Me.lc=O}function rt(r){return r&65535}function tt(r){const u=rt(r);return u>32767?u-65536:u}const q={a:0,b:0};function ue(r,u){const E=tt(r),j=tt(u),a=E+(j&1)+(j>>1),l=a,T=a-j;q.a=l,q.b=T}function pe(r,u){const E=rt(r),O=rt(u),j=E-(O>>1)&65535,a=O+j-32768&65535;q.a=a,q.b=j}function Ve(r,u,E,O,j,a,l){const T=l<16384,v=E>j?j:E;let g=1,G,K;for(;g<=v;)g<<=1;for(g>>=1,G=g,g>>=1;g>=1;){K=0;const H=K+a*(j-G),Z=a*g,re=a*G,ie=O*g,se=O*G;let oe,we,Ge,ze;for(;K<=H;K+=re){let De=K;const Ue=K+O*(E-G);for(;De<=Ue;De+=se){const ve=De+ie,je=De+Z,Le=je+ie;T?(ue(r[De+u],r[je+u]),oe=q.a,Ge=q.b,ue(r[ve+u],r[Le+u]),we=q.a,ze=q.b,ue(oe,we),r[De+u]=q.a,r[ve+u]=q.b,ue(Ge,ze),r[je+u]=q.a,r[Le+u]=q.b):(pe(r[De+u],r[je+u]),oe=q.a,Ge=q.b,pe(r[ve+u],r[Le+u]),we=q.a,ze=q.b,pe(oe,we),r[De+u]=q.a,r[ve+u]=q.b,pe(Ge,ze),r[je+u]=q.a,r[Le+u]=q.b)}if(E&g){const ve=De+Z;T?ue(r[De+u],r[ve+u]):pe(r[De+u],r[ve+u]),oe=q.a,r[ve+u]=q.b,r[De+u]=oe}}if(j&g){let De=K;const Ue=K+O*(E-G);for(;De<=Ue;De+=se){const ve=De+ie;T?ue(r[De+u],r[ve+u]):pe(r[De+u],r[ve+u]),oe=q.a,r[ve+u]=q.b,r[De+u]=oe}}G=g,g>>=1}return K}function ye(r,u,E,O,j,a,l,T,v){let g=0,G=0;const K=l,H=Math.trunc(O.value+(j+7)/8);for(;O.value<H;)for(Ne(g,G,E,O),g=Ce.c,G=Ce.lc;G>=14;){const re=g>>G-14&16383,ie=u[re];if(ie.len)G-=ie.len,He(ie.lit,a,g,G,E,O,T,v,K),g=Me.c,G=Me.lc;else{if(!ie.p)throw new Error("hufDecode issues");let se;for(se=0;se<ie.lit;se++){const oe=Y(r[ie.p[se]]);for(;G<oe&&O.value<H;)Ne(g,G,E,O),g=Ce.c,G=Ce.lc;if(G>=oe&&_e(r[ie.p[se]])==(g>>G-oe&(1<<oe)-1)){G-=oe,He(ie.p[se],a,g,G,E,O,T,v,K),g=Me.c,G=Me.lc;break}}if(se==ie.lit)throw new Error("hufDecode issues")}}const Z=8-j&7;for(g>>=Z,G-=Z;G>0;){const re=u[g<<14-G&16383];if(re.len)G-=re.len,He(re.lit,a,g,G,E,O,T,v,K),g=Me.c,G=Me.lc;else throw new Error("hufDecode issues")}return!0}function Oe(r,u,E,O,j,a){const l={value:0},T=E.value,v=xe(u,E),g=xe(u,E);E.value+=4;const G=xe(u,E);if(E.value+=4,v<0||v>=65537||g<0||g>=65537)throw new Error("Something wrong with HUF_ENCSIZE");const K=new Array(65537),H=new Array(16384);I(H);const Z=O-(E.value-T);if(z(r,E,Z,v,g,K),G>8*(O-(E.value-T)))throw new Error("Something wrong with hufUncompress");he(K,v,g,H),ye(K,H,r,E,G,g,a,j,l)}function dt(r,u,E){for(let O=0;O<E;++O)u[O]=r[u[O]]}function Ke(r){for(let u=1;u<r.length;u++){const E=r[u-1]+r[u]-128;r[u]=E}}function Je(r,u){let E=0,O=Math.floor((r.length+1)/2),j=0;const a=r.length-1;for(;!(j>a||(u[j++]=r[E++],j>a));)u[j++]=r[O++]}function it(r){let u=r.byteLength;const E=new Array;let O=0;const j=new DataView(r);for(;u>0;){const a=j.getInt8(O++);if(a<0){const l=-a;u-=l+1;for(let T=0;T<l;T++)E.push(j.getUint8(O++))}else{const l=a;u-=2;const T=j.getUint8(O++);for(let v=0;v<l+1;v++)E.push(T)}}return E}function Ye(r,u,E,O,j,a){let l=new DataView(a.buffer);const T=E[r.idx[0]].width,v=E[r.idx[0]].height,g=3,G=Math.floor(T/8),K=Math.ceil(T/8),H=Math.ceil(v/8),Z=T-(K-1)*8,re=v-(H-1)*8,ie={value:0},se=new Array(g),oe=new Array(g),we=new Array(g),Ge=new Array(g),ze=new Array(g);for(let Ue=0;Ue<g;++Ue)ze[Ue]=u[r.idx[Ue]],se[Ue]=Ue<1?0:se[Ue-1]+K*H,oe[Ue]=new Float32Array(64),we[Ue]=new Uint16Array(64),Ge[Ue]=new Uint16Array(K*64);for(let Ue=0;Ue<H;++Ue){let ve=8;Ue==H-1&&(ve=re);let je=8;for(let We=0;We<K;++We){We==K-1&&(je=Z);for(let $e=0;$e<g;++$e)we[$e].fill(0),we[$e][0]=j[se[$e]++],C(ie,O,we[$e]),ht(we[$e],oe[$e]),Qe(oe[$e]);at(oe);for(let $e=0;$e<g;++$e)Pe(oe[$e],Ge[$e],We*64)}let Le=0;for(let We=0;We<g;++We){const $e=E[r.idx[We]].type;for(let Et=8*Ue;Et<8*Ue+ve;++Et){Le=ze[We][Et];for(let Pt=0;Pt<G;++Pt){const Ze=Pt*64+(Et&7)*8;l.setUint16(Le+0*$e,Ge[We][Ze+0],!0),l.setUint16(Le+2*$e,Ge[We][Ze+1],!0),l.setUint16(Le+4*$e,Ge[We][Ze+2],!0),l.setUint16(Le+6*$e,Ge[We][Ze+3],!0),l.setUint16(Le+8*$e,Ge[We][Ze+4],!0),l.setUint16(Le+10*$e,Ge[We][Ze+5],!0),l.setUint16(Le+12*$e,Ge[We][Ze+6],!0),l.setUint16(Le+14*$e,Ge[We][Ze+7],!0),Le+=16*$e}}if(G!=K)for(let Et=8*Ue;Et<8*Ue+ve;++Et){const Pt=ze[We][Et]+8*G*2*$e,Ze=G*64+(Et&7)*8;for(let mt=0;mt<je;++mt)l.setUint16(Pt+mt*2*$e,Ge[We][Ze+mt],!0)}}}const De=new Uint16Array(T);l=new DataView(a.buffer);for(let Ue=0;Ue<g;++Ue){E[r.idx[Ue]].decoded=!0;const ve=E[r.idx[Ue]].type;if(E[Ue].type==2)for(let je=0;je<v;++je){const Le=ze[Ue][je];for(let We=0;We<T;++We)De[We]=l.getUint16(Le+We*2*ve,!0);for(let We=0;We<T;++We)l.setFloat32(Le+We*2*ve,k(De[We]),!0)}}}function pt(r,u,E,O,j,a){const l=new DataView(a.buffer),T=E[r],v=T.width,g=T.height,G=Math.ceil(v/8),K=Math.ceil(g/8),H=Math.floor(v/8),Z=v-(G-1)*8,re=g-(K-1)*8,ie={value:0};let se=0;const oe=new Float32Array(64),we=new Uint16Array(64),Ge=new Uint16Array(G*64);for(let ze=0;ze<K;++ze){let De=8;ze==K-1&&(De=re);for(let Ue=0;Ue<G;++Ue)we.fill(0),we[0]=j[se++],C(ie,O,we),ht(we,oe),Qe(oe),Pe(oe,Ge,Ue*64);for(let Ue=8*ze;Ue<8*ze+De;++Ue){let ve=u[r][Ue];for(let je=0;je<H;++je){const Le=je*64+(Ue&7)*8;for(let We=0;We<8;++We)l.setUint16(ve+We*2*T.type,Ge[Le+We],!0);ve+=16*T.type}if(G!=H){const je=H*64+(Ue&7)*8;for(let Le=0;Le<Z;++Le)l.setUint16(ve+Le*2*T.type,Ge[je+Le],!0)}}}T.decoded=!0}function C(r,u,E){let O,j=1;for(;j<64;)O=u[r.value],O==65280?j=64:O>>8==255?j+=O&255:(E[j]=O,j++),r.value++}function ht(r,u){u[0]=k(r[0]),u[1]=k(r[1]),u[2]=k(r[5]),u[3]=k(r[6]),u[4]=k(r[14]),u[5]=k(r[15]),u[6]=k(r[27]),u[7]=k(r[28]),u[8]=k(r[2]),u[9]=k(r[4]),u[10]=k(r[7]),u[11]=k(r[13]),u[12]=k(r[16]),u[13]=k(r[26]),u[14]=k(r[29]),u[15]=k(r[42]),u[16]=k(r[3]),u[17]=k(r[8]),u[18]=k(r[12]),u[19]=k(r[17]),u[20]=k(r[25]),u[21]=k(r[30]),u[22]=k(r[41]),u[23]=k(r[43]),u[24]=k(r[9]),u[25]=k(r[11]),u[26]=k(r[18]),u[27]=k(r[24]),u[28]=k(r[31]),u[29]=k(r[40]),u[30]=k(r[44]),u[31]=k(r[53]),u[32]=k(r[10]),u[33]=k(r[19]),u[34]=k(r[23]),u[35]=k(r[32]),u[36]=k(r[39]),u[37]=k(r[45]),u[38]=k(r[52]),u[39]=k(r[54]),u[40]=k(r[20]),u[41]=k(r[22]),u[42]=k(r[33]),u[43]=k(r[38]),u[44]=k(r[46]),u[45]=k(r[51]),u[46]=k(r[55]),u[47]=k(r[60]),u[48]=k(r[21]),u[49]=k(r[34]),u[50]=k(r[37]),u[51]=k(r[47]),u[52]=k(r[50]),u[53]=k(r[56]),u[54]=k(r[59]),u[55]=k(r[61]),u[56]=k(r[35]),u[57]=k(r[36]),u[58]=k(r[48]),u[59]=k(r[49]),u[60]=k(r[57]),u[61]=k(r[58]),u[62]=k(r[62]),u[63]=k(r[63])}function Qe(r){const u=.5*Math.cos(.7853975),E=.5*Math.cos(3.14159/16),O=.5*Math.cos(3.14159/8),j=.5*Math.cos(3*3.14159/16),a=.5*Math.cos(5*3.14159/16),l=.5*Math.cos(3*3.14159/8),T=.5*Math.cos(7*3.14159/16),v=new Array(4),g=new Array(4),G=new Array(4),K=new Array(4);for(let H=0;H<8;++H){const Z=H*8;v[0]=O*r[Z+2],v[1]=l*r[Z+2],v[2]=O*r[Z+6],v[3]=l*r[Z+6],g[0]=E*r[Z+1]+j*r[Z+3]+a*r[Z+5]+T*r[Z+7],g[1]=j*r[Z+1]-T*r[Z+3]-E*r[Z+5]-a*r[Z+7],g[2]=a*r[Z+1]-E*r[Z+3]+T*r[Z+5]+j*r[Z+7],g[3]=T*r[Z+1]-a*r[Z+3]+j*r[Z+5]-E*r[Z+7],G[0]=u*(r[Z+0]+r[Z+4]),G[3]=u*(r[Z+0]-r[Z+4]),G[1]=v[0]+v[3],G[2]=v[1]-v[2],K[0]=G[0]+G[1],K[1]=G[3]+G[2],K[2]=G[3]-G[2],K[3]=G[0]-G[1],r[Z+0]=K[0]+g[0],r[Z+1]=K[1]+g[1],r[Z+2]=K[2]+g[2],r[Z+3]=K[3]+g[3],r[Z+4]=K[3]-g[3],r[Z+5]=K[2]-g[2],r[Z+6]=K[1]-g[1],r[Z+7]=K[0]-g[0]}for(let H=0;H<8;++H)v[0]=O*r[16+H],v[1]=l*r[16+H],v[2]=O*r[48+H],v[3]=l*r[48+H],g[0]=E*r[8+H]+j*r[24+H]+a*r[40+H]+T*r[56+H],g[1]=j*r[8+H]-T*r[24+H]-E*r[40+H]-a*r[56+H],g[2]=a*r[8+H]-E*r[24+H]+T*r[40+H]+j*r[56+H],g[3]=T*r[8+H]-a*r[24+H]+j*r[40+H]-E*r[56+H],G[0]=u*(r[H]+r[32+H]),G[3]=u*(r[H]-r[32+H]),G[1]=v[0]+v[3],G[2]=v[1]-v[2],K[0]=G[0]+G[1],K[1]=G[3]+G[2],K[2]=G[3]-G[2],K[3]=G[0]-G[1],r[0+H]=K[0]+g[0],r[8+H]=K[1]+g[1],r[16+H]=K[2]+g[2],r[24+H]=K[3]+g[3],r[32+H]=K[3]-g[3],r[40+H]=K[2]-g[2],r[48+H]=K[1]-g[1],r[56+H]=K[0]-g[0]}function at(r){for(let u=0;u<64;++u){const E=r[0][u],O=r[1][u],j=r[2][u];r[0][u]=E+1.5747*j,r[1][u]=E-.1873*O-.4682*j,r[2][u]=E+1.8556*O}}function Pe(r,u,E){for(let O=0;O<64;++O)u[E+O]=mr.toHalfFloat(_(r[O]))}function _(r){return r<=1?Math.sign(r)*Math.pow(Math.abs(r),2.2):Math.sign(r)*Math.pow(S,Math.abs(r)-1)}function o(r){return new DataView(r.array.buffer,r.offset.value,r.size)}function y(r){const u=r.viewer.buffer.slice(r.offset.value,r.offset.value+r.size),E=new Uint8Array(it(u)),O=new Uint8Array(E.length);return Ke(E),Je(E,O),new DataView(O.buffer)}function te(r){const u=r.array.slice(r.offset.value,r.offset.value+r.size),E=Xn(u),O=new Uint8Array(E.length);return Ke(E),Je(E,O),new DataView(O.buffer)}function ae(r){const u=r.viewer,E={value:r.offset.value},O=new Uint16Array(r.columns*r.lines*(r.inputChannels.length*r.type)),j=new Uint8Array(8192);let a=0;const l=new Array(r.inputChannels.length);for(let re=0,ie=r.inputChannels.length;re<ie;re++)l[re]={},l[re].start=a,l[re].end=l[re].start,l[re].nx=r.columns,l[re].ny=r.lines,l[re].size=r.type,a+=l[re].nx*l[re].ny*l[re].size;const T=Te(u,E),v=Te(u,E);if(v>=8192)throw new Error("Something is wrong with PIZ_COMPRESSION BITMAP_SIZE");if(T<=v)for(let re=0;re<v-T+1;re++)j[re+T]=Se(u,E);const g=new Uint16Array(65536),G=le(j,g),K=xe(u,E);Oe(r.array,u,E,K,O,a);for(let re=0;re<r.inputChannels.length;++re){const ie=l[re];for(let se=0;se<l[re].size;++se)Ve(O,ie.start+se,ie.nx,ie.size,ie.ny,ie.nx*ie.size,G)}dt(g,O,a);let H=0;const Z=new Uint8Array(O.buffer.byteLength);for(let re=0;re<r.lines;re++)for(let ie=0;ie<r.inputChannels.length;ie++){const se=l[ie],oe=se.nx*se.size,we=new Uint8Array(O.buffer,se.end*2,oe*2);Z.set(we,H),H+=oe*2,se.end+=oe}return new DataView(Z.buffer)}function J(r){const u=r.array.slice(r.offset.value,r.offset.value+r.size),E=Xn(u),O=r.inputChannels.length*r.lines*r.columns*r.totalBytes,j=new ArrayBuffer(O),a=new DataView(j);let l=0,T=0;const v=new Array(4);for(let g=0;g<r.lines;g++)for(let G=0;G<r.inputChannels.length;G++){let K=0;switch(r.inputChannels[G].pixelType){case 1:v[0]=l,v[1]=v[0]+r.columns,l=v[1]+r.columns;for(let Z=0;Z<r.columns;++Z){const re=E[v[0]++]<<8|E[v[1]++];K+=re,a.setUint16(T,K,!0),T+=2}break;case 2:v[0]=l,v[1]=v[0]+r.columns,v[2]=v[1]+r.columns,l=v[2]+r.columns;for(let Z=0;Z<r.columns;++Z){const re=E[v[0]++]<<24|E[v[1]++]<<16|E[v[2]++]<<8;K+=re,a.setUint32(T,K,!0),T+=4}break}}return a}function Ae(r){const u=r.viewer,E={value:r.offset.value},O=new Uint8Array(r.columns*r.lines*(r.inputChannels.length*r.type*2)),j={version:Fe(u,E),unknownUncompressedSize:Fe(u,E),unknownCompressedSize:Fe(u,E),acCompressedSize:Fe(u,E),dcCompressedSize:Fe(u,E),rleCompressedSize:Fe(u,E),rleUncompressedSize:Fe(u,E),rleRawSize:Fe(u,E),totalAcUncompressedCount:Fe(u,E),totalDcUncompressedCount:Fe(u,E),acCompression:Fe(u,E)};if(j.version<2)throw new Error("EXRLoader.parse: "+Gt.compression+" version "+j.version+" is unsupported");const a=new Array;let l=Te(u,E)-2;for(;l>0;){const ie=me(u.buffer,E),se=Se(u,E),oe=se>>2&3,we=(se>>4)-1,Ge=new Int8Array([we])[0],ze=Se(u,E);a.push({name:ie,index:Ge,type:ze,compression:oe}),l-=ie.length+3}const T=Gt.channels,v=new Array(r.inputChannels.length);for(let ie=0;ie<r.inputChannels.length;++ie){const se=v[ie]={},oe=T[ie];se.name=oe.name,se.compression=0,se.decoded=!1,se.type=oe.pixelType,se.pLinear=oe.pLinear,se.width=r.columns,se.height=r.lines}const g={idx:new Array(3)};for(let ie=0;ie<r.inputChannels.length;++ie){const se=v[ie];for(let oe=0;oe<a.length;++oe){const we=a[oe];se.name==we.name&&(se.compression=we.compression,we.index>=0&&(g.idx[we.index]=ie),se.offset=ie)}}let G,K,H;if(j.acCompressedSize>0)switch(j.acCompression){case 0:G=new Uint16Array(j.totalAcUncompressedCount),Oe(r.array,u,E,j.acCompressedSize,G,j.totalAcUncompressedCount);break;case 1:const ie=r.array.slice(E.value,E.value+j.totalAcUncompressedCount),se=Xn(ie);G=new Uint16Array(se.buffer),E.value+=j.totalAcUncompressedCount;break}if(j.dcCompressedSize>0){const ie={array:r.array,offset:E,size:j.dcCompressedSize};K=new Uint16Array(te(ie).buffer),E.value+=j.dcCompressedSize}if(j.rleRawSize>0){const ie=r.array.slice(E.value,E.value+j.rleCompressedSize),se=Xn(ie);H=it(se.buffer),E.value+=j.rleCompressedSize}let Z=0;const re=new Array(v.length);for(let ie=0;ie<re.length;++ie)re[ie]=new Array;for(let ie=0;ie<r.lines;++ie)for(let se=0;se<v.length;++se)re[se].push(Z),Z+=v[se].width*r.type*2;g.idx[0]!==void 0&&v[g.idx[0]]&&Ye(g,re,v,G,K,O);for(let ie=0;ie<v.length;++ie){const se=v[ie];if(!se.decoded)switch(se.compression){case 2:let oe=0,we=0;for(let Ge=0;Ge<r.lines;++Ge){let ze=re[ie][oe];for(let De=0;De<se.width;++De){for(let Ue=0;Ue<2*se.type;++Ue)O[ze++]=H[we+Ue*se.width*se.height];we++}oe++}break;case 1:pt(ie,re,v,G,K,O);break;default:throw new Error("EXRLoader.parse: unsupported channel compression")}}return new DataView(O.buffer)}function me(r,u){const E=new Uint8Array(r);let O=0;for(;E[u.value+O]!=0;)O+=1;const j=new TextDecoder().decode(E.slice(u.value,u.value+O));return u.value=u.value+O+1,j}function Ie(r,u,E){const O=new TextDecoder().decode(new Uint8Array(r).slice(u.value,u.value+E));return u.value=u.value+E,O}function Be(r,u){const E=ce(r,u),O=xe(r,u);return[E,O]}function fe(r,u){const E=xe(r,u),O=xe(r,u);return[E,O]}function ce(r,u){const E=r.getInt32(u.value,!0);return u.value=u.value+4,E}function xe(r,u){const E=r.getUint32(u.value,!0);return u.value=u.value+4,E}function Re(r,u){const E=r[u.value];return u.value=u.value+1,E}function Se(r,u){const E=r.getUint8(u.value);return u.value=u.value+1,E}const Fe=function(r,u){let E;return"getBigInt64"in DataView.prototype?E=Number(r.getBigInt64(u.value,!0)):E=r.getUint32(u.value+4,!0)+Number(r.getUint32(u.value,!0)<<32),u.value+=8,E};function P(r,u){const E=r.getFloat32(u.value,!0);return u.value+=4,E}function ge(r,u){return mr.toHalfFloat(P(r,u))}function k(r){const u=(r&31744)>>10,E=r&1023;return(r>>15?-1:1)*(u?u===31?E?NaN:1/0:Math.pow(2,u-15)*(1+E/1024):6103515625e-14*(E/1024))}function Te(r,u){const E=r.getUint16(u.value,!0);return u.value+=2,E}function de(r,u){return k(Te(r,u))}function Q(r,u,E,O){const j=E.value,a=[];for(;E.value<j+O-1;){const l=me(u,E),T=ce(r,E),v=Se(r,E);E.value+=3;const g=ce(r,E),G=ce(r,E);a.push({name:l,pixelType:T,pLinear:v,xSampling:g,ySampling:G})}return E.value+=1,a}function be(r,u){const E=P(r,u),O=P(r,u),j=P(r,u),a=P(r,u),l=P(r,u),T=P(r,u),v=P(r,u),g=P(r,u);return{redX:E,redY:O,greenX:j,greenY:a,blueX:l,blueY:T,whiteX:v,whiteY:g}}function ke(r,u){const E=["NO_COMPRESSION","RLE_COMPRESSION","ZIPS_COMPRESSION","ZIP_COMPRESSION","PIZ_COMPRESSION","PXR24_COMPRESSION","B44_COMPRESSION","B44A_COMPRESSION","DWAA_COMPRESSION","DWAB_COMPRESSION"],O=Se(r,u);return E[O]}function ot(r,u){const E=ce(r,u),O=ce(r,u),j=ce(r,u),a=ce(r,u);return{xMin:E,yMin:O,xMax:j,yMax:a}}function nt(r,u){const E=["INCREASING_Y","DECREASING_Y","RANDOM_Y"],O=Se(r,u);return E[O]}function Lt(r,u){const E=["ENVMAP_LATLONG","ENVMAP_CUBE"],O=Se(r,u);return E[O]}function Dt(r,u){const E=["ONE_LEVEL","MIPMAP_LEVELS","RIPMAP_LEVELS"],O=["ROUND_DOWN","ROUND_UP"],j=xe(r,u),a=xe(r,u),l=Se(r,u);return{xSize:j,ySize:a,levelMode:E[l&15],roundingMode:O[l>>4]}}function Fn(r,u){const E=P(r,u),O=P(r,u);return[E,O]}function vn(r,u){const E=P(r,u),O=P(r,u),j=P(r,u);return[E,O,j]}function ti(r,u,E,O,j){if(O==="string"||O==="stringvector"||O==="iccProfile")return Ie(u,E,j);if(O==="chlist")return Q(r,u,E,j);if(O==="chromaticities")return be(r,E);if(O==="compression")return ke(r,E);if(O==="box2i")return ot(r,E);if(O==="envmap")return Lt(r,E);if(O==="tiledesc")return Dt(r,E);if(O==="lineOrder")return nt(r,E);if(O==="float")return P(r,E);if(O==="v2f")return Fn(r,E);if(O==="v3f")return vn(r,E);if(O==="int")return ce(r,E);if(O==="rational")return Be(r,E);if(O==="timecode")return fe(r,E);if(O==="preview")return E.value+=j,"skipped";E.value+=j}function On(r,u){const E=Math.log2(r);return u=="ROUND_DOWN"?Math.floor(E):Math.ceil(E)}function Bn(r,u,E){let O=0;switch(r.levelMode){case"ONE_LEVEL":O=1;break;case"MIPMAP_LEVELS":O=On(Math.max(u,E),r.roundingMode)+1;break;case"RIPMAP_LEVELS":throw new Error("THREE.EXRLoader: RIPMAP_LEVELS tiles currently unsupported.")}return O}function Bt(r,u,E,O){const j=new Array(r);for(let a=0;a<r;a++){const l=1<<a;let T=u/l|0;O=="ROUND_UP"&&T*l<u&&(T+=1);const v=Math.max(T,1);j[a]=(v+E-1)/E|0}return j}function Sn(){const r=this,u=r.offset,E={value:0};for(let O=0;O<r.tileCount;O++){const j=ce(r.viewer,u),a=ce(r.viewer,u);u.value+=8,r.size=xe(r.viewer,u);const l=j*r.blockWidth,T=a*r.blockHeight;r.columns=l+r.blockWidth>r.width?r.width-l:r.blockWidth,r.lines=T+r.blockHeight>r.height?r.height-T:r.blockHeight;const v=r.columns*r.totalBytes,G=r.size<r.lines*v?r.uncompress(r):o(r);u.value+=r.size;for(let K=0;K<r.lines;K++){const H=K*r.columns*r.totalBytes;for(let Z=0;Z<r.inputChannels.length;Z++){const re=Gt.channels[Z].name,ie=r.channelByteOffsets[re]*r.columns,se=r.decodeChannels[re];if(se===void 0)continue;E.value=H+ie;const oe=(r.height-(1+T+K))*r.outLineWidth;for(let we=0;we<r.columns;we++){const Ge=oe+(we+l)*r.outputChannels+se;r.byteArray[Ge]=r.getter(G,E)}}}}}function Gn(){const r=this,u=r.offset,E={value:0};for(let O=0;O<r.height/r.blockHeight;O++){const j=ce(r.viewer,u)-Gt.dataWindow.yMin;r.size=xe(r.viewer,u),r.lines=j+r.blockHeight>r.height?r.height-j:r.blockHeight;const a=r.columns*r.totalBytes,T=r.size<r.lines*a?r.uncompress(r):o(r);u.value+=r.size;for(let v=0;v<r.blockHeight;v++){const g=O*r.blockHeight,G=v+r.scanOrder(g);if(G>=r.height)continue;const K=v*a,H=(r.height-1-G)*r.outLineWidth;for(let Z=0;Z<r.inputChannels.length;Z++){const re=Gt.channels[Z].name,ie=r.channelByteOffsets[re]*r.columns,se=r.decodeChannels[re];if(se!==void 0){E.value=K+ie;for(let oe=0;oe<r.columns;oe++){const we=H+oe*r.outputChannels+se;r.byteArray[we]=r.getter(T,E)}}}}}}function Hn(r,u,E){const O={};if(r.getUint32(0,!0)!=20000630)throw new Error("THREE.EXRLoader: Provided file doesn't appear to be in OpenEXR format.");O.version=r.getUint8(4);const j=r.getUint8(5);O.spec={singleTile:!!(j&2),longName:!!(j&4),deepFormat:!!(j&8),multiPart:!!(j&16)},E.value=8;let a=!0;for(;a;){const l=me(u,E);if(l==="")a=!1;else{const T=me(u,E),v=xe(r,E),g=ti(r,u,E,T,v);g===void 0?console.warn(`THREE.EXRLoader: Skipped unknown header attribute type '${T}'.`):O[l]=g}}if((j&-7)!=0)throw console.error("THREE.EXRHeader:",O),new Error("THREE.EXRLoader: Provided file is currently unsupported.");return O}function ln(r,u,E,O,j,a){const l={size:0,viewer:u,array:E,offset:O,width:r.dataWindow.xMax-r.dataWindow.xMin+1,height:r.dataWindow.yMax-r.dataWindow.yMin+1,inputChannels:r.channels,channelByteOffsets:{},shouldExpand:!1,scanOrder:null,totalBytes:null,columns:null,lines:null,type:null,uncompress:null,getter:null,format:null,colorSpace:yt};switch(r.compression){case"NO_COMPRESSION":l.blockHeight=1,l.uncompress=o;break;case"RLE_COMPRESSION":l.blockHeight=1,l.uncompress=y;break;case"ZIPS_COMPRESSION":l.blockHeight=1,l.uncompress=te;break;case"ZIP_COMPRESSION":l.blockHeight=16,l.uncompress=te;break;case"PIZ_COMPRESSION":l.blockHeight=32,l.uncompress=ae;break;case"PXR24_COMPRESSION":l.blockHeight=16,l.uncompress=J;break;case"DWAA_COMPRESSION":l.blockHeight=32,l.uncompress=Ae;break;case"DWAB_COMPRESSION":l.blockHeight=256,l.uncompress=Ae;break;default:throw new Error("EXRLoader.parse: "+r.compression+" is unsupported")}const T={};for(const H of r.channels)switch(H.name){case"Y":case"R":case"G":case"B":case"A":T[H.name]=!0,l.type=H.pixelType}let v=!1,g=!1;if(T.R&&T.G&&T.B)l.outputChannels=4;else if(T.Y)l.outputChannels=1;else throw new Error("EXRLoader.parse: file contains unsupported data channels.");switch(l.outputChannels){case 4:a==Mt?(v=!T.A,l.format=Mt,l.colorSpace=yt,l.outputChannels=4,l.decodeChannels={R:0,G:1,B:2,A:3}):a==zt?(l.format=zt,l.colorSpace=yt,l.outputChannels=2,l.decodeChannels={R:0,G:1}):a==bn?(l.format=bn,l.colorSpace=yt,l.outputChannels=1,l.decodeChannels={R:0}):g=!0;break;case 1:a==Mt?(v=!0,l.format=Mt,l.colorSpace=yt,l.outputChannels=4,l.shouldExpand=!0,l.decodeChannels={Y:0}):a==zt?(l.format=zt,l.colorSpace=yt,l.outputChannels=2,l.shouldExpand=!0,l.decodeChannels={Y:0}):a==bn?(l.format=bn,l.colorSpace=yt,l.outputChannels=1,l.decodeChannels={Y:0}):g=!0;break;default:g=!0}if(g)throw new Error("EXRLoader.parse: invalid output format for specified file.");if(l.type==1)switch(j){case Ft:l.getter=de;break;case bt:l.getter=Te;break}else if(l.type==2)switch(j){case Ft:l.getter=P;break;case bt:l.getter=ge}else throw new Error("EXRLoader.parse: unsupported pixelType "+l.type+" for "+r.compression+".");l.columns=l.width;const G=l.width*l.height*l.outputChannels;switch(j){case Ft:l.byteArray=new Float32Array(G),v&&l.byteArray.fill(1,0,G);break;case bt:l.byteArray=new Uint16Array(G),v&&l.byteArray.fill(15360,0,G);break;default:console.error("THREE.EXRLoader: unsupported type: ",j);break}let K=0;for(const H of r.channels)l.decodeChannels[H.name]!==void 0&&(l.channelByteOffsets[H.name]=K),K+=H.pixelType*2;if(l.totalBytes=K,l.outLineWidth=l.width*l.outputChannels,r.lineOrder==="INCREASING_Y"?l.scanOrder=H=>H:l.scanOrder=H=>l.height-1-H,r.spec.singleTile){l.blockHeight=r.tiles.ySize,l.blockWidth=r.tiles.xSize;const H=Bn(r.tiles,l.width,l.height),Z=Bt(H,l.width,r.tiles.xSize,r.tiles.roundingMode),re=Bt(H,l.height,r.tiles.ySize,r.tiles.roundingMode);l.tileCount=Z[0]*re[0];for(let ie=0;ie<H;ie++)for(let se=0;se<re[ie];se++)for(let oe=0;oe<Z[ie];oe++)Fe(u,O);l.decode=Sn.bind(l)}else{l.blockWidth=l.width;const H=Math.ceil(l.height/l.blockHeight);for(let Z=0;Z<H;Z++)Fe(u,O);l.decode=Gn.bind(l)}return l}const En={value:0},tn=new DataView(n),Vn=new Uint8Array(n),Gt=Hn(tn,n,En),Ht=ln(Gt,tn,Vn,En,this.type,this.outputFormat);if(Ht.decode(),Ht.shouldExpand){const r=Ht.byteArray;if(this.outputFormat==Mt)for(let u=0;u<r.length;u+=4)r[u+2]=r[u+1]=r[u];else if(this.outputFormat==zt)for(let u=0;u<r.length;u+=2)r[u+1]=r[u]}return{header:Gt,width:Ht.width,height:Ht.height,data:Ht.byteArray,format:Ht.format,colorSpace:Ht.colorSpace,type:this.type}}setDataType(n){return this.type=n,this}setOutputFormat(n){return this.outputFormat=n,this}load(n,t,i,c){function s(p,M){p.colorSpace=M.colorSpace,p.minFilter=Tt,p.magFilter=Tt,p.generateMipmaps=!1,p.flipY=!1,t&&t(p,M)}return super.load(n,s,i,c)}}class Ri extends Yt{constructor(n,t={}){super(n),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new Pn;const i=this,c=t.color!==void 0?new ct(t.color):new ct(8355711),s=t.textureWidth||512,p=t.textureHeight||512,M=t.clipBias||0,N=t.shader||Ri.ReflectorShader,b=t.multisample!==void 0?t.multisample:4,U=new Wr,A=new Xe,m=new Xe,x=new Xe,w=new en,B=new Xe(0,0,-1),d=new xt,f=new Xe,R=new Xe,L=new xt,D=new en,V=this.camera,F=new Ot(s,p,{samples:b,type:bt}),W=new qt({name:N.name!==void 0?N.name:"unspecified",uniforms:jr.clone(N.uniforms),fragmentShader:N.fragmentShader,vertexShader:N.vertexShader});W.uniforms.tDiffuse.value=F.texture,W.uniforms.color.value=c,W.uniforms.textureMatrix.value=D,this.material=W,this.onBeforeRender=function(h,S,le){if(m.setFromMatrixPosition(i.matrixWorld),x.setFromMatrixPosition(le.matrixWorld),w.extractRotation(i.matrixWorld),A.set(0,0,1),A.applyMatrix4(w),f.subVectors(m,x),f.dot(A)>0===!0&&this.forceUpdate===!1)return;f.reflect(A).negate(),f.add(m),w.extractRotation(le.matrixWorld),B.set(0,0,-1),B.applyMatrix4(w),B.add(x),R.subVectors(m,B),R.reflect(A).negate(),R.add(m),V.position.copy(f),V.up.set(0,1,0),V.up.applyMatrix4(w),V.up.reflect(A),V.lookAt(R),V.far=le.far,V.updateMatrixWorld(),V.projectionMatrix.copy(le.projectionMatrix),D.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),D.multiply(V.projectionMatrix),D.multiply(V.matrixWorldInverse),D.multiply(i.matrixWorld),U.setFromNormalAndCoplanarPoint(A,m),U.applyMatrix4(V.matrixWorldInverse),d.set(U.normal.x,U.normal.y,U.normal.z,U.constant);const X=V.projectionMatrix;L.x=(Math.sign(d.x)+X.elements[8])/X.elements[0],L.y=(Math.sign(d.y)+X.elements[9])/X.elements[5],L.z=-1,L.w=(1+X.elements[10])/X.elements[14],d.multiplyScalar(2/d.dot(L)),X.elements[2]=d.x,X.elements[6]=d.y,X.elements[10]=d.z+1-M,X.elements[14]=d.w,i.visible=!1;const ee=h.getRenderTarget(),$=h.xr.enabled,ne=h.shadowMap.autoUpdate;h.xr.enabled=!1,h.shadowMap.autoUpdate=!1,h.setRenderTarget(F),h.state.buffers.depth.setMask(!0),h.autoClear===!1&&h.clear(),h.render(S,V),h.xr.enabled=$,h.shadowMap.autoUpdate=ne,h.setRenderTarget(ee);const z=le.viewport;z!==void 0&&h.state.viewport(z),i.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return F},this.dispose=function(){F.dispose(),i.material.dispose()}}}Ri.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};export{ed as E,ga as R,Ju as W,Ri as a,ju as m};
