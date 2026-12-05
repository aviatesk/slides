import{A as e,L as t,T as n,X as r,_ as i,_t as a,b as o,g as s,ht as c,x as l}from"./modules/shiki-B6CMAte1.js";import{n as u,t as d}from"./slidev/context-DX28fKGB.js";import{t as f}from"./slidev/default-CvngYHUG.js";import{t as p}from"./slidev/CodeBlockWrapper-CuiiDA-b.js";var m={class:`console-sm`},h={__name:`slides.md__slidev_11`,setup(h){let{$slidev:g,$nav:_,$clicksContext:v,$clicks:y,$page:b,$renderContext:x,$frontmatter:S}=u();return v.setup(),(u,h)=>{let g=p;return t(),i(f,a(n(c(d)(c(S),10))),{default:r(()=>[h[1]||=s(`h1`,null,[o(`The same analysis for agents: `),s(`code`,null,`jetls check`)],-1),s(`div`,m,[l(g,e({lines:!1},{title:``,ranges:[`3-8,10-15,17-19`]}),{default:r(()=>[...h[0]||=[s(`pre`,{class:`shiki shiki-themes vitesse-dark vitesse-light slidev-code`,style:{"--shiki-dark":`#dbd7caee`,"--shiki-light":`#393a34`,"--shiki-dark-bg":`#121212`,"--shiki-light-bg":`#ffffff`}},[s(`code`,{class:`language-text`},[s(`span`,{class:`line`},[s(`span`,null,`$ jetls check snippets/shapes.jl`)]),o(`
`),s(`span`,{class:`line`},[s(`span`,null,`⋮`)]),o(`
`),s(`span`,{class:`line`},[s(`span`,null,`# @ snippets/shapes.jl:29,5`)]),o(`
`),s(`span`,{class:`line`},[s(`span`,null,`function counter()`)]),o(`
`),s(`span`,{class:`line`},[s(`span`,null,`    n = 0`)]),o(`
`),s(`span`,{class:`line`},[s(`span`,null,"#   ╙ ── `n` is captured and boxed [info:lowering/captured-boxed-variable]")]),o(`
`),s(`span`,{class:`line`},[s(`span`,null,`    next!() = (n += 1)`)]),o(`
`),s(`span`,{class:`line`},[s(`span`,null,`    return next!`)]),o(`
`),s(`span`,{class:`line`},[s(`span`,null,`⋮`)]),o(`
`),s(`span`,{class:`line`},[s(`span`,null,`# @ snippets/shapes.jl:59,1`)]),o(`
`),s(`span`,{class:`line`},[s(`span`,null,`        s isa Square && (sq = s; break)`)]),o(`
`),s(`span`,{class:`line`},[s(`span`,null,`    end`)]),o(`
`),s(`span`,{class:`line`},[s(`span`,null,`    return area(sq)`)]),o(`
`),s(`span`,{class:`line`},[s(`span`,null,"└─────────────────┘ ── MethodError: no matching method found `area(::Nothing)` (1/2 union split) [warn:inference/method-error]")]),o(`
`),s(`span`,{class:`line`},[s(`span`,null,`end`)]),o(`
`),s(`span`,{class:`line`},[s(`span`,null,`#`)]),o(`
`),s(`span`,{class:`line`},[s(`span`,null,`# Closest candidates are:`)]),o(`
`),s(`span`,{class:`line`},[s(`span`,null,"# - `area(!Matched::Square)`")]),o(`
`),s(`span`,{class:`line`},[s(`span`,null,"# - `area(!Matched::Circle)`")]),o(`
`),s(`span`,{class:`line`},[s(`span`,null,`⋮`)]),o(`
`),s(`span`,{class:`line`},[s(`span`,null,`# Check failed (--exit-severity=warn)`)])])],-1)]]),_:1},16)]),h[2]||=s(`div`,{class:`check-cards`},[s(`div`,null,[s(`strong`,null,`Whole packages`),s(`a`,{href:`https://aviatesk.github.io/JETLS.jl/release/cli-check/#cli-check/input`,target:`_blank`},[s(`code`,null,`jetls check`)]),o(` checks the package in the current directory `)]),s(`div`,null,[s(`strong`,null,`Edits before they are written`),o(` pipe the edited file into `),s(`a`,{href:`https://aviatesk.github.io/JETLS.jl/release/cli-check/#cli-check/input/stdin`,target:`_blank`},[s(`code`,null,`jetls check --stdin-filename=src/utils.jl -`)])]),s(`div`,null,[s(`strong`,null,`CI`),o(` the same check as a `),s(`a`,{href:`https://aviatesk.github.io/JETLS.jl/release/cli-check/#cli-check/github-actions`,target:`_blank`},`GitHub Action`),o(`, failing on warnings `)])],-1)]),_:1},16)}}};export{h as default};