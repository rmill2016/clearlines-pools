// Blocks.tsx

import { useTina } from 'tinacms/dist/react'
import type { PagesBlocks } from '../../.tina/__generated__/types'

// Example Component
import { Hero } from './Hero'

export const Blocks = (props: any) => {
	const { data } = useTina({
		data: props.data,
		query: props.query,
		variables: props.variables,
	})
	return data.pages.blocks?.map((block: PagesBlocks, i: number) => {
		if (block) {
			switch (block.__typename) {
				case 'PagesBlocksHeroBlock':
					return <Hero {...block} key={i} />
				// case 'PagesBlocksVideo':
				// 	return <Video {...block} key={i} />
				//   case 'PagesBlocksWhyChooseUs':
				//     return <WhyChooseUs {...block} key={i}/>
				//   case 'PagesBlocksSingleText':
				//     return <SingleText {...block} key={i}/>
				//   case 'PagesBlocksSbsBlock':
				//     return <SBS {...block} key={i}/>
				//   case 'PagesBlocksServicesBlock':
				//     return <Services {...block} key={i}/>
				//   case 'PagesBlocksQuoteBlock':
				//     return <BigQuote {...block} key={i}/>
				//   case 'PagesBlocksSbsPairBlock':
				//     return <SBSPair {...block} key={i}/>
				//   case 'PagesBlocksTwoColumnHeader':
				//     return <TwoColumnHeader {...block} key={i}/>
				//   case 'PagesBlocksTwoColumnContent':
				//     return <TwoColumnContent {...block} key={i}/>
				//   case 'PagesBlocksTeamBlock':
				//     return <Team {...block} key={i}/>
				//   case 'PagesBlocksContactBlock':
				//     return <Contact {...block} key={i}/>
				//   case 'PagesBlocksFullPageBlock':
				//     return <FullPage {...block} key={i}/>
			}
		}
		return null
	})
}
