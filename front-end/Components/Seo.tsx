import Head from "next/head";

type Props = { title: string; description?: string; image?: string };

const Seo = ({ title, description, image }: Props) => (
    <Head>
        <title>{title}</title>
        <meta property="og:title" content={title} />
        <meta property="og:site_name" content="Subvero" />
        {description && <meta name="description" content={description} />}
        {description && <meta property="og:description" content={description} />}
        {image && <meta property="og:image" content={image} />}
        {image && <meta name="twitter:card" content="summary_large_image" />}
    </Head>
);

export default Seo;