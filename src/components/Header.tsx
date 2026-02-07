import { tinaField } from 'tinacms/dist/react'
import type { LayoutHeader } from '../../.tina/__generated__/types'
import { Image } from './Image'

interface ExtendedHeader extends LayoutHeader {
	'client:tina': boolean
}

export const Header = (props: ExtendedHeader) => {
	const { cta, links, logo } = props
	return (
		<header id="cs-navigation">
			<div className="cs-container">
				<a href="/" className="cs-logo" aria-label="back to home">
					<Image src={logo} lazy={false} height={100} width={150} />
				</a>
				<nav className="cs-nav" role="navigation">
					<button className="cs-toggle" aria-label="mobile menu toggle">
						<div className="cs-box" aria-hidden="true">
							<span className="cs-line cs-line1" aria-hidden="true"></span>
							<span className="cs-line cs-line2" aria-hidden="true"></span>
							<span className="cs-line cs-line3" aria-hidden="true"></span>
						</div>
					</button>
					<div className="cs-ul-wrapper">
						{links && (
							<ul id="cs-expanded" className="cs-ul" aria-expanded="false">
								{links.map((link, i: number) => {
									if (link)
										return (
											<li className="cs-li" key={i}>
												<a href={link.linkto as string} className="cs-li-link">
													{link.text}
												</a>
											</li>
										)
								})}
							</ul>
						)}
					</div>
				</nav>
				{cta && (
					<a
						href={cta.linkto as string}
						className="cs-button-solid cs-nav-button"
					>
						{cta.text}
					</a>
				)}
				{/* <button id="dark-mode-toggle" aria-label="dark mode toggle">
            <svg className="cs-moon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 480" style="enable-background:new 0 0 480 480" xml:space="preserve"><path d="M459.782 347.328c-4.288-5.28-11.488-7.232-17.824-4.96-17.76 6.368-37.024 9.632-57.312 9.632-97.056 0-176-78.976-176-176 0-58.4 28.832-112.768 77.12-145.472 5.472-3.712 8.096-10.4 6.624-16.832S285.638 2.4 279.078 1.44C271.59.352 264.134 0 256.646 0c-132.352 0-240 107.648-240 240s107.648 240 240 240c84 0 160.416-42.688 204.352-114.176 3.552-5.792 3.04-13.184-1.216-18.496z"/></svg>
            <img className="cs-sun" aria-hidden="true" src="https://csimg.nyc3.cdn.digitaloceanspaces.com/Icons%2Fsun.svg" decoding="async" alt="moon" width="15" height="15">
        </button> */}
			</div>
		</header>
	)
}
