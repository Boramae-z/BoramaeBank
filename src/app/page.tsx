import ProductCard from "@/components/ProductCard";
import { products } from "@/data/products";
import styles from "./page.module.css";

export default function Home() {
    // Sort products by rate (Low to High) as requested
    const sortedProducts = [...products].sort((a, b) => a.rate - b.rate);

    return (
        <main>
            {/* Hero Section */}
            <section className={styles.hero}>
                <div className="container">
                    <div className={styles.heroContent}>
                        <h1 className={styles.heroTitle}>
                            내일의 꿈을 위한<br />
                            <span className={styles.heroHighlight}>가장 현명한 선택</span>
                        </h1>
                        <p className={styles.heroSubtitle}>
                            보라매페이와 함께 안전하고 든든한 미래를 설계하세요.<br />
                            고객님의 자산을 최우선으로 생각합니다.
                        </p>
                        <button className="btn btn-primary btn-lg">상품 보러가기</button>
                    </div>
                </div>
            </section>

            {/* Product List Section */}
            <section className={styles.productsSection}>
                <div className="container">
                    <div className={styles.sectionHeader}>
                        <h2 className={styles.sectionTitle}>추천 금융 상품</h2>
                        <p className={styles.sectionDesc}>고객님에게 딱 맞는 상품을 찾아보세요</p>
                    </div>

                    <div className={styles.grid}>
                        {sortedProducts.map((product) => (
                            <ProductCard
                                key={product.id}
                                id={product.id}
                                name={product.name}
                                type={product.type}
                                rate={product.rate}
                                description={product.description}
                            />
                        ))}
                    </div>
                </div>
            </section>
        </main>
    );
}
