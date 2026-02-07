import { tinaField } from 'tinacms/dist/react'
import { TinaMarkdown } from 'tinacms/dist/rich-text'
import { Image } from './Image'

import './Hero.css'
import type { PagesBlocksHeroBlock } from '../../.tina/__generated__/types'

export const Hero = (props: PagesBlocksHeroBlock) => {
	const { background, content } = props

	return (
		<section id="hero-1786">
			<div className="cs-container">
				{content && (
					<div
						className="cs-content"
						data-tina-field={tinaField(props, 'content')}
					>
						<TinaMarkdown content={content} />
					</div>
				)}
			</div>

			{background && (
				<div
					className="cs-background"
					data-tina-field={tinaField(props, 'background')}
				>
					<Image src={background} lazy={false} width={1920} height={1080} />
				</div>
			)}
		</section>
	)
}
