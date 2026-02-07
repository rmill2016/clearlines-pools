export const Image = (props: {
	src: string
	width?: number
	height?: number
	lazy: boolean
}) => {
	function appendMobileSuffixToImage(imageUrl: string) {
		const lastDotIndex = imageUrl.lastIndexOf('.')
		const imageUrlWithoutExtension = imageUrl.slice(0, lastDotIndex)
		const imageExtension = imageUrl.slice(lastDotIndex)

		// Check if the image extension is for mobile
		if (
			imageExtension === '.jpg' ||
			imageExtension === '.png' ||
			imageExtension === '.jpeg' ||
			imageExtension === '.gif' ||
			imageExtension === '.webp'
		) {
			return imageUrlWithoutExtension + '-m' + imageExtension
		} else {
			return imageUrl
		}
	}

	function convertToAltTag(imageString: string) {
		// Remove path and extension
		let altText = imageString.slice(
			imageString.lastIndexOf('/') + 1,
			imageString.lastIndexOf('.')
		)

		// Replace underscores with spaces
		altText = altText.replace(/_/g, ' ')

		// Replace dashes with spaces
		altText = altText.replace(/-/g, ' ')

		// Replace all remaining special characters with spaces
		altText = altText.replaceAll(/[^a-zA-Z0-9 ]/g, ' ')

		// Convert to title case
		altText = altText
			.toLowerCase()
			.split(' ')
			.map((word) => word.charAt(0).toUpperCase() + word.slice(1))
			.join(' ')

		return altText
	}

	// Example usage
	const imageUrl = props.src
	const mobileImageUrl = appendMobileSuffixToImage(imageUrl)

	if (props.lazy == true) {
		return (
			<picture>
				<source media="(max-width: 600px)" srcSet={mobileImageUrl} />
				<source media="(min-width: 601px)" srcSet={imageUrl} />
				<img
					src={imageUrl}
					alt={convertToAltTag(imageUrl)}
					loading="lazy"
					decoding="async"
					role="img"
				/>
			</picture>
		)
	}

	return (
		<picture>
			<source media="(max-width: 600px)" srcSet={mobileImageUrl} />
			<source media="(min-width: 601px)" srcSet={imageUrl} />
			<img
				src={imageUrl}
				alt={convertToAltTag(imageUrl)}
				loading="eager"
				fetchPriority="high"
				role="img"
			/>
		</picture>
	)
}
