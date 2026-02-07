import { tinaField } from 'tinacms/dist/react'
import type { LayoutFooter } from '../../.tina/__generated__/types'
import { TinaMarkdown } from 'tinacms/dist/rich-text'

interface ExtendsFooter extends LayoutFooter {
	'client:tina': boolean
}

export const Footer = (props: ExtendsFooter) => {
	const { contactInfo, logo, slogan } = props

	return (
		<footer id="cs-footer-271">
			<div className="cs-container">
				<div className="cs-logo-group">
					{logo && (
						<a aria-label="go back to home" className="cs-logo" href="/">
							<img
								className="cs-logo-img light"
								aria-hidden="true"
								loading="lazy"
								decoding="async"
								src={logo as string}
								alt="logo"
								width="240"
								height="32"
							/>

							<img
								className="cs-logo-img dark"
								aria-hidden="true"
								loading="lazy"
								decoding="async"
								src={logo as string}
								alt="logo"
								width="240"
								height="32"
							/>
						</a>
					)}
					{slogan && <TinaMarkdown content={slogan} />}
				</div>
				{contactInfo && contactInfo[0] && (
					<ul className="cs-nav">
						<li className="cs-nav-li">
							<span className="cs-header">{contactInfo[0].title}</span>
						</li>
						<li className="cs-nav-li">
							<a className="cs-nav-link" href="">
								{contactInfo[0].description}
							</a>
						</li>
					</ul>
				)}
				{contactInfo && contactInfo[1] && (
					<ul className="cs-nav">
						<li className="cs-nav-li">
							<span className="cs-header">{contactInfo[1].title}</span>
						</li>
						<li className="cs-nav-li">
							<a
								className="cs-nav-link"
								href={`tel: ${contactInfo[1].description?.replaceAll(' ', '')}`}
							>
								{contactInfo[1].description}
							</a>
						</li>
					</ul>
				)}
				<div className="cs-bottom">
					<span className="cs-copyright">© 2024 Copyright</span>
				</div>
			</div>
		</footer>
	)
}
