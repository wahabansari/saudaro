import { Icon } from '@/icons';
import { BrandLogo } from '@/components/ui/BrandLogo';
import './productdetail.css';

// Generated from the design canvas page "ProductDetail" by convert-artifact-v2. Do not hand-edit; re-run the generator.
export default function ProductDetail() {
  return (
    <>
      <a className="sa-skip" href="#main">
        Skip to content
      </a>
      <header className="sa-nav sa-nav--grid" style={{ background: "var(--white)" }}>
        <div className="wrap navbar-wrap navbar-grid">
          <a href="/" style={{ display: "flex", alignItems: "center" }}>
            <BrandLogo />
          </a>
          <nav aria-label="Primary" style={{ display: "flex", gap: "26px", justifyContent: "center" }}>
            <div className="sa-megawrap">
              <button type="button" className="sa-nav__link ic-row" aria-haspopup="true">
                <Icon name="grip" size={20} />
                Categories
                <Icon name="chevron-down-duo" size={20} />
              </button>
              <div className="sa-megamenu">
                <div className="sa-mega__panel">
                  <div>
                    <p className="sa-mega__col-title">
                      All categories
                    </p>
                    <a className="sa-mega__cat" href="/catalog" style={{ fontWeight: "600", marginBottom: "4px" }}>
                      <Icon name="grip" size={20} />
                      All categories
                    </a>
                    <div className="sa-mega__cats">
                      <div className="sa-mega__cat-wrap">
                        <a className="sa-mega__cat" href="/catalog">
                          <Icon name="package" size={20} />
                          Rice & Grains
                          <Icon name="chevron-right" size={20} />
                        </a>
                        <div className="sa-mega__flyout">
                          <div className="sa-mega__flyout-panel">
                            <p className="sa-mega__col-title" style={{ margin: "0 0 6px" }}>
                              Rice & Grains
                            </p>
                            <a href="/catalog">
                              Basmati rice
                            </a>
                            <a href="/catalog">
                              Parboiled rice
                            </a>
                            <a href="/catalog">
                              Wheat & maize
                            </a>
                            <a href="/catalog" style={{ color: "var(--link)", fontWeight: "500", marginTop: "4px" }}>
                              All Rice & Grains
                              <Icon name="arrow-right" size={20} />
                            </a>
                          </div>
                        </div>
                      </div>
                      <div className="sa-mega__cat-wrap">
                        <a className="sa-mega__cat" href="/catalog">
                          <Icon name="package" size={20} />
                          Spices & Herbs
                          <Icon name="chevron-right" size={20} />
                        </a>
                        <div className="sa-mega__flyout">
                          <div className="sa-mega__flyout-panel">
                            <p className="sa-mega__col-title" style={{ margin: "0 0 6px" }}>
                              Spices & Herbs
                            </p>
                            <a href="/catalog">
                              Chilli & paprika
                            </a>
                            <a href="/catalog">
                              Cumin & coriander
                            </a>
                            <a href="/catalog">
                              Turmeric
                            </a>
                            <a href="/catalog" style={{ color: "var(--link)", fontWeight: "500", marginTop: "4px" }}>
                              All Spices & Herbs
                              <Icon name="arrow-right" size={20} />
                            </a>
                          </div>
                        </div>
                      </div>
                      <div className="sa-mega__cat-wrap">
                        <a className="sa-mega__cat" href="/catalog">
                          <Icon name="factory" size={20} />
                          Textiles & Apparel
                          <Icon name="chevron-right" size={20} />
                        </a>
                        <div className="sa-mega__flyout">
                          <div className="sa-mega__flyout-panel">
                            <p className="sa-mega__col-title" style={{ margin: "0 0 6px" }}>
                              Textiles & Apparel
                            </p>
                            <a href="/catalog">
                              Woven fabric
                            </a>
                            <a href="/catalog">
                              Knitwear
                            </a>
                            <a href="/catalog">
                              Home textiles
                            </a>
                            <a href="/catalog" style={{ color: "var(--link)", fontWeight: "500", marginTop: "4px" }}>
                              All Textiles & Apparel
                              <Icon name="arrow-right" size={20} />
                            </a>
                          </div>
                        </div>
                      </div>
                      <div className="sa-mega__cat-wrap">
                        <a className="sa-mega__cat" href="/catalog">
                          <Icon name="truck" size={20} />
                          Leather & Footwear
                          <Icon name="chevron-right" size={20} />
                        </a>
                        <div className="sa-mega__flyout">
                          <div className="sa-mega__flyout-panel">
                            <p className="sa-mega__col-title" style={{ margin: "0 0 6px" }}>
                              Leather & Footwear
                            </p>
                            <a href="/catalog">
                              Finished leather
                            </a>
                            <a href="/catalog">
                              Safety footwear
                            </a>
                            <a href="/catalog">
                              Leather goods
                            </a>
                            <a href="/catalog" style={{ color: "var(--link)", fontWeight: "500", marginTop: "4px" }}>
                              All Leather & Footwear
                              <Icon name="arrow-right" size={20} />
                            </a>
                          </div>
                        </div>
                      </div>
                      <div className="sa-mega__cat-wrap">
                        <a className="sa-mega__cat" href="/catalog">
                          <Icon name="certificate" size={20} />
                          Pharma & Medical Supplies
                          <Icon name="chevron-right" size={20} />
                        </a>
                        <div className="sa-mega__flyout">
                          <div className="sa-mega__flyout-panel">
                            <p className="sa-mega__col-title" style={{ margin: "0 0 6px" }}>
                              Pharma & Medical Supplies
                            </p>
                            <a href="/catalog">
                              Generic medicines
                            </a>
                            <a href="/catalog">
                              PPE & consumables
                            </a>
                            <a href="/catalog">
                              Medical devices
                            </a>
                            <a href="/catalog" style={{ color: "var(--link)", fontWeight: "500", marginTop: "4px" }}>
                              All Pharma & Medical Supplies
                              <Icon name="arrow-right" size={20} />
                            </a>
                          </div>
                        </div>
                      </div>
                      <div className="sa-mega__cat-wrap">
                        <a className="sa-mega__cat" href="/catalog">
                          <Icon name="building" size={20} />
                          Construction Materials
                          <Icon name="chevron-right" size={20} />
                        </a>
                        <div className="sa-mega__flyout">
                          <div className="sa-mega__flyout-panel">
                            <p className="sa-mega__col-title" style={{ margin: "0 0 6px" }}>
                              Construction Materials
                            </p>
                            <a href="/catalog">
                              Cement & clinker
                            </a>
                            <a href="/catalog">
                              Tiles & marble
                            </a>
                            <a href="/catalog">
                              Steel & rebar
                            </a>
                            <a href="/catalog" style={{ color: "var(--link)", fontWeight: "500", marginTop: "4px" }}>
                              All Construction Materials
                              <Icon name="arrow-right" size={20} />
                            </a>
                          </div>
                        </div>
                      </div>
                      <div className="sa-mega__cat-wrap">
                        <a className="sa-mega__cat" href="/catalog">
                          <Icon name="gear" size={20} />
                          Industrial Machinery
                          <Icon name="chevron-right" size={20} />
                        </a>
                        <div className="sa-mega__flyout">
                          <div className="sa-mega__flyout-panel">
                            <p className="sa-mega__col-title" style={{ margin: "0 0 6px" }}>
                              Industrial Machinery
                            </p>
                            <a href="/catalog">
                              Textile machinery
                            </a>
                            <a href="/catalog">
                              Packaging machinery
                            </a>
                            <a href="/catalog">
                              Spare parts
                            </a>
                            <a href="/catalog" style={{ color: "var(--link)", fontWeight: "500", marginTop: "4px" }}>
                              All Industrial Machinery
                              <Icon name="arrow-right" size={20} />
                            </a>
                          </div>
                        </div>
                      </div>
                      <div className="sa-mega__cat-wrap">
                        <a className="sa-mega__cat" href="/catalog">
                          <Icon name="chart" size={20} />
                          Chemicals
                          <Icon name="chevron-right" size={20} />
                        </a>
                        <div className="sa-mega__flyout">
                          <div className="sa-mega__flyout-panel">
                            <p className="sa-mega__col-title" style={{ margin: "0 0 6px" }}>
                              Chemicals
                            </p>
                            <a href="/catalog">
                              Industrial chemicals
                            </a>
                            <a href="/catalog">
                              Dyes & pigments
                            </a>
                            <a href="/catalog">
                              Agro-chemicals
                            </a>
                            <a href="/catalog" style={{ color: "var(--link)", fontWeight: "500", marginTop: "4px" }}>
                              All Chemicals
                              <Icon name="arrow-right" size={20} />
                            </a>
                          </div>
                        </div>
                      </div>
                      <div className="sa-mega__cat-wrap">
                        <a className="sa-mega__cat" href="/catalog">
                          <Icon name="archive" size={20} />
                          Packaging & Printing
                          <Icon name="chevron-right" size={20} />
                        </a>
                        <div className="sa-mega__flyout">
                          <div className="sa-mega__flyout-panel">
                            <p className="sa-mega__col-title" style={{ margin: "0 0 6px" }}>
                              Packaging & Printing
                            </p>
                            <a href="/catalog">
                              Flexible packaging
                            </a>
                            <a href="/catalog">
                              Corrugated boxes
                            </a>
                            <a href="/catalog">
                              Labels & printing
                            </a>
                            <a href="/catalog" style={{ color: "var(--link)", fontWeight: "500", marginTop: "4px" }}>
                              All Packaging & Printing
                              <Icon name="arrow-right" size={20} />
                            </a>
                          </div>
                        </div>
                      </div>
                      <div className="sa-mega__cat-wrap">
                        <a className="sa-mega__cat" href="/catalog">
                          <Icon name="home" size={20} />
                          Furniture & Home Decor
                          <Icon name="chevron-right" size={20} />
                        </a>
                        <div className="sa-mega__flyout">
                          <div className="sa-mega__flyout-panel">
                            <p className="sa-mega__col-title" style={{ margin: "0 0 6px" }}>
                              Furniture & Home Decor
                            </p>
                            <a href="/catalog">
                              Office furniture
                            </a>
                            <a href="/catalog">
                              Outdoor furniture
                            </a>
                            <a href="/catalog">
                              Handicrafts
                            </a>
                            <a href="/catalog" style={{ color: "var(--link)", fontWeight: "500", marginTop: "4px" }}>
                              All Furniture & Home Decor
                              <Icon name="arrow-right" size={20} />
                            </a>
                          </div>
                        </div>
                      </div>
                      <div className="sa-mega__cat-wrap">
                        <a className="sa-mega__cat" href="/catalog">
                          <Icon name="heart" size={20} />
                          Beauty & Personal Care
                          <Icon name="chevron-right" size={20} />
                        </a>
                        <div className="sa-mega__flyout">
                          <div className="sa-mega__flyout-panel">
                            <p className="sa-mega__col-title" style={{ margin: "0 0 6px" }}>
                              Beauty & Personal Care
                            </p>
                            <a href="/catalog">
                              Skincare
                            </a>
                            <a href="/catalog">
                              Haircare
                            </a>
                            <a href="/catalog">
                              Essential oils
                            </a>
                            <a href="/catalog" style={{ color: "var(--link)", fontWeight: "500", marginTop: "4px" }}>
                              All Beauty & Personal Care
                              <Icon name="arrow-right" size={20} />
                            </a>
                          </div>
                        </div>
                      </div>
                      <div className="sa-mega__cat-wrap">
                        <a className="sa-mega__cat" href="/catalog">
                          <Icon name="store" size={20} />
                          Consumer Electronics
                          <Icon name="chevron-right" size={20} />
                        </a>
                        <div className="sa-mega__flyout">
                          <div className="sa-mega__flyout-panel">
                            <p className="sa-mega__col-title" style={{ margin: "0 0 6px" }}>
                              Consumer Electronics
                            </p>
                            <a href="/catalog">
                              Mobile accessories
                            </a>
                            <a href="/catalog">
                              Home appliances
                            </a>
                            <a href="/catalog">
                              Audio & wearables
                            </a>
                            <a href="/catalog" style={{ color: "var(--link)", fontWeight: "500", marginTop: "4px" }}>
                              All Consumer Electronics
                              <Icon name="arrow-right" size={20} />
                            </a>
                          </div>
                        </div>
                      </div>
                      <div className="sa-mega__cat-wrap">
                        <a className="sa-mega__cat" href="/catalog">
                          <Icon name="ship" size={20} />
                          Automotive & Transportation
                          <Icon name="chevron-right" size={20} />
                        </a>
                        <div className="sa-mega__flyout">
                          <div className="sa-mega__flyout-panel">
                            <p className="sa-mega__col-title" style={{ margin: "0 0 6px" }}>
                              Automotive & Transportation
                            </p>
                            <a href="/catalog">
                              Auto parts
                            </a>
                            <a href="/catalog">
                              Tyres & rubber
                            </a>
                            <a href="/catalog">
                              Batteries
                            </a>
                            <a href="/catalog" style={{ color: "var(--link)", fontWeight: "500", marginTop: "4px" }}>
                              All Automotive & Transportation
                              <Icon name="arrow-right" size={20} />
                            </a>
                          </div>
                        </div>
                      </div>
                      <div className="sa-mega__cat-wrap">
                        <a className="sa-mega__cat" href="/catalog">
                          <Icon name="star" size={20} />
                          Sports & Entertainment
                          <Icon name="chevron-right" size={20} />
                        </a>
                        <div className="sa-mega__flyout">
                          <div className="sa-mega__flyout-panel">
                            <p className="sa-mega__col-title" style={{ margin: "0 0 6px" }}>
                              Sports & Entertainment
                            </p>
                            <a href="/catalog">
                              Sportswear
                            </a>
                            <a href="/catalog">
                              Gym equipment
                            </a>
                            <a href="/catalog">
                              Outdoor gear
                            </a>
                            <a href="/catalog" style={{ color: "var(--link)", fontWeight: "500", marginTop: "4px" }}>
                              All Sports & Entertainment
                              <Icon name="arrow-right" size={20} />
                            </a>
                          </div>
                        </div>
                      </div>
                      <div className="sa-mega__cat-wrap">
                        <a className="sa-mega__cat" href="/catalog">
                          <Icon name="package" size={20} />
                          Toys & Hobbies
                          <Icon name="chevron-right" size={20} />
                        </a>
                        <div className="sa-mega__flyout">
                          <div className="sa-mega__flyout-panel">
                            <p className="sa-mega__col-title" style={{ margin: "0 0 6px" }}>
                              Toys & Hobbies
                            </p>
                            <a href="/catalog">
                              Educational toys
                            </a>
                            <a href="/catalog">
                              Outdoor toys
                            </a>
                            <a href="/catalog">
                              Hobby & craft
                            </a>
                            <a href="/catalog" style={{ color: "var(--link)", fontWeight: "500", marginTop: "4px" }}>
                              All Toys & Hobbies
                              <Icon name="arrow-right" size={20} />
                            </a>
                          </div>
                        </div>
                      </div>
                      <div className="sa-mega__cat-wrap">
                        <a className="sa-mega__cat" href="/catalog">
                          <Icon name="certificate" size={20} />
                          Jewelry & Accessories
                          <Icon name="chevron-right" size={20} />
                        </a>
                        <div className="sa-mega__flyout">
                          <div className="sa-mega__flyout-panel">
                            <p className="sa-mega__col-title" style={{ margin: "0 0 6px" }}>
                              Jewelry & Accessories
                            </p>
                            <a href="/catalog">
                              Gemstones
                            </a>
                            <a href="/catalog">
                              Fashion jewelry
                            </a>
                            <a href="/catalog">
                              Bags & wallets
                            </a>
                            <a href="/catalog" style={{ color: "var(--link)", fontWeight: "500", marginTop: "4px" }}>
                              All Jewelry & Accessories
                              <Icon name="arrow-right" size={20} />
                            </a>
                          </div>
                        </div>
                      </div>
                      <div className="sa-mega__cat-wrap">
                        <a className="sa-mega__cat" href="/catalog">
                          <Icon name="factory" size={20} />
                          Metals & Minerals
                          <Icon name="chevron-right" size={20} />
                        </a>
                        <div className="sa-mega__flyout">
                          <div className="sa-mega__flyout-panel">
                            <p className="sa-mega__col-title" style={{ margin: "0 0 6px" }}>
                              Metals & Minerals
                            </p>
                            <a href="/catalog">
                              Copper & brass
                            </a>
                            <a href="/catalog">
                              Marble & granite
                            </a>
                            <a href="/catalog">
                              Scrap metal
                            </a>
                            <a href="/catalog" style={{ color: "var(--link)", fontWeight: "500", marginTop: "4px" }}>
                              All Metals & Minerals
                              <Icon name="arrow-right" size={20} />
                            </a>
                          </div>
                        </div>
                      </div>
                      <div className="sa-mega__cat-wrap">
                        <a className="sa-mega__cat" href="/catalog">
                          <Icon name="globe" size={20} />
                          Agriculture & Fresh Produce
                          <Icon name="chevron-right" size={20} />
                        </a>
                        <div className="sa-mega__flyout">
                          <div className="sa-mega__flyout-panel">
                            <p className="sa-mega__col-title" style={{ margin: "0 0 6px" }}>
                              Agriculture & Fresh Produce
                            </p>
                            <a href="/catalog">
                              Fresh fruit
                            </a>
                            <a href="/catalog">
                              Vegetables
                            </a>
                            <a href="/catalog">
                              Seeds & grains
                            </a>
                            <a href="/catalog" style={{ color: "var(--link)", fontWeight: "500", marginTop: "4px" }}>
                              All Agriculture & Fresh Produce
                              <Icon name="arrow-right" size={20} />
                            </a>
                          </div>
                        </div>
                      </div>
                      <div className="sa-mega__cat-wrap">
                        <a className="sa-mega__cat" href="/catalog">
                          <Icon name="archive" size={20} />
                          Energy & Renewables
                          <Icon name="chevron-right" size={20} />
                        </a>
                        <div className="sa-mega__flyout">
                          <div className="sa-mega__flyout-panel">
                            <p className="sa-mega__col-title" style={{ margin: "0 0 6px" }}>
                              Energy & Renewables
                            </p>
                            <a href="/catalog">
                              Solar equipment
                            </a>
                            <a href="/catalog">
                              LED lighting
                            </a>
                            <a href="/catalog">
                              Batteries & storage
                            </a>
                            <a href="/catalog" style={{ color: "var(--link)", fontWeight: "500", marginTop: "4px" }}>
                              All Energy & Renewables
                              <Icon name="arrow-right" size={20} />
                            </a>
                          </div>
                        </div>
                      </div>
                      <div className="sa-mega__cat-wrap">
                        <a className="sa-mega__cat" href="/catalog">
                          <Icon name="building" size={20} />
                          Office & Stationery
                          <Icon name="chevron-right" size={20} />
                        </a>
                        <div className="sa-mega__flyout">
                          <div className="sa-mega__flyout-panel">
                            <p className="sa-mega__col-title" style={{ margin: "0 0 6px" }}>
                              Office & Stationery
                            </p>
                            <a href="/catalog">
                              Paper products
                            </a>
                            <a href="/catalog">
                              Writing instruments
                            </a>
                            <a href="/catalog">
                              Office supplies
                            </a>
                            <a href="/catalog" style={{ color: "var(--link)", fontWeight: "500", marginTop: "4px" }}>
                              All Office & Stationery
                              <Icon name="arrow-right" size={20} />
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>
                    <a className="sa-mega__viewall" href="/catalog">
                      <Icon name="grip" size={20} />
                      View all categories
                      <Icon name="arrow-right" size={20} />
                    </a>
                  </div>
                  <div className="sa-mega__side">
                    <div className="sa-mega__group">
                      <p className="sa-mega__col-title">
                        For buyers
                      </p>
                      <a href="/rfqs/new">
                        Post an RFQ
                      </a>
                      <a href="/catalog">
                        Browse the catalog
                      </a>
                      <a href="/catalog">
                        How sourcing works
                      </a>
                      <a href="/catalog">
                        Trade assurance
                      </a>
                    </div>
                    <div className="sa-mega__group">
                      <p className="sa-mega__col-title">
                        For exporters
                      </p>
                      <a href="/register">
                        Create an exporter profile
                      </a>
                      <a href="/catalog">
                        Verification process
                      </a>
                      <a href="/rfqs/new">
                        Respond to RFQs
                      </a>
                      <a href="/catalog">
                        Seller fees
                      </a>
                    </div>
                    <div className="sa-mega__group">
                      <p className="sa-mega__col-title">
                        Resources
                      </p>
                      <a href="/catalog">
                        Trust &amp; verification
                      </a>
                      <a href="/catalog">
                        Incoterms guide
                      </a>
                      <a href="/catalog">
                        Help center
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="sa-megawrap">
              <button type="button" className="sa-nav__link ic-row" aria-haspopup="true">
                Catalog
                <Icon name="chevron-down-duo" size={20} />
              </button>
              <div className="sa-megamenu sa-dropmenu">
                <div className="sa-mega__panel">
                  <div className="sa-mega__group">
                    <a href="/catalog">
                      All products
                    </a>
                    <a href="/catalog">
                      Verified exporters only
                    </a>
                    <a href="/rfqs">
                      Trending RFQs
                    </a>
                    <a href="/catalog">
                      New arrivals
                    </a>
                    <a href="/catalog">
                      Compare suppliers
                    </a>
                    <a href="/catalog">
                      Saved searches
                    </a>
                  </div>
                </div>
              </div>
            </div>
            <div className="sa-megawrap">
              <button type="button" className="sa-nav__link ic-row" aria-haspopup="true">
                Exporters
                <Icon name="chevron-down-duo" size={20} />
              </button>
              <div className="sa-megamenu sa-dropmenu">
                <div className="sa-mega__panel">
                  <div className="sa-mega__group">
                    <a href="/exporters/indus-rice-mills">
                      All exporters
                    </a>
                    <a href="/exporters/indus-rice-mills">
                      Top rated exporters
                    </a>
                    <a href="/register">
                      Become a verified exporter
                    </a>
                    <a href="/catalog">
                      Verification levels explained
                    </a>
                    <a href="/exporters/indus-rice-mills">
                      Exporter directory by region
                    </a>
                    <a href="/catalog">
                      Request a sample
                    </a>
                  </div>
                </div>
              </div>
            </div>
            <div className="sa-megawrap">
              <button type="button" className="sa-nav__link ic-row" aria-haspopup="true">
                How it works
                <Icon name="chevron-down-duo" size={20} />
              </button>
              <div className="sa-megamenu sa-dropmenu">
                <div className="sa-mega__panel">
                  <div className="sa-mega__group">
                    <a href="/catalog">
                      For importers
                    </a>
                    <a href="/catalog">
                      For exporters
                    </a>
                    <a href="/catalog">
                      Trade assurance
                    </a>
                    <a href="/catalog">
                      Pricing & fees
                    </a>
                    <a href="/catalog">
                      Safety & disputes
                    </a>
                    <a href="/catalog">
                      FAQs
                    </a>
                  </div>
                </div>
              </div>
            </div>
            <div className="sa-megawrap">
              <button type="button" className="sa-nav__link ic-row" aria-haspopup="true">
                Trust & verification
                <Icon name="chevron-down-duo" size={20} />
              </button>
              <div className="sa-megamenu sa-dropmenu">
                <div className="sa-mega__panel">
                  <div className="sa-mega__group">
                    <a href="/catalog">
                      Verification levels
                    </a>
                    <a href="/catalog">
                      Trade assurance
                    </a>
                    <a href="/catalog">
                      Document checks
                    </a>
                    <a href="/catalog">
                      Verified badges explained
                    </a>
                    <a href="/catalog">
                      Appeal a decision
                    </a>
                    <a href="/catalog">
                      Report an issue
                    </a>
                  </div>
                </div>
              </div>
            </div>
            <div className="sa-megawrap">
              <button type="button" className="sa-nav__link ic-row" aria-haspopup="true">
                Help
                <Icon name="chevron-down-duo" size={20} />
              </button>
              <div className="sa-megamenu sa-dropmenu">
                <div className="sa-mega__panel">
                  <div className="sa-mega__group">
                    <a href="/catalog">
                      Help center
                    </a>
                    <a href="/catalog">
                      Contact support
                    </a>
                    <a href="/catalog">
                      Incoterms guide
                    </a>
                    <a href="/catalog">
                      Shipping & customs help
                    </a>
                    <a href="/account">
                      Account help
                    </a>
                    <a href="/catalog">
                      FAQs
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </nav>
          <div style={{ display: "flex", gap: "10px", alignItems: "center", justifyContent: "flex-end" }}>
            <a className="sa-btn sa-btn--text sa-btn--sm" href="/login">
              Sign in
            </a>
            <a className="sa-btn sa-btn--sm" href="/rfqs/new">
              <Icon name="plus" size={20} />
              Post an RFQ
            </a>
          </div>
        </div>
      </header>
      <main id="main">
        <nav aria-label="Breadcrumb" className="wrap" style={{ paddingTop: "24px" }}>
          <ol className="sa-crumb">
            <li>
              <a href="/">
                Home
              </a>
            </li>
            <li>
              <a href="/catalog">
                Catalog
              </a>
            </li>
            <li>
              <a href="/catalog">
                Rice & grains
              </a>
            </li>
            <li aria-current="page">
              Basmati Rice 1121 Steam
            </li>
          </ol>
        </nav>
        <div className="wrap" style={{ padding: "28px 0 0" }}>
          <div className="grid-2" style={{ gap: "40px", alignItems: "stretch" }}>
            <div style={{ display: "grid", gridTemplateColumns: "72px 1fr", gap: "10px", height: "100%" }}>
              <div style={{ display: "grid", gap: "8px", alignContent: "start" }}>
                <div style={{ width: "72px", height: "72px", borderRadius: "10px", background: "var(--grey-100)", border: "2px solid var(--action)", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--grey-400)" }}>
                  <Icon name="package" size={20} />
                </div>
                <div style={{ width: "72px", height: "72px", borderRadius: "10px", background: "var(--grey-100)", border: "2px solid var(--grey-200)", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--grey-400)" }}>
                  <Icon name="package" size={20} />
                </div>
                <div style={{ width: "72px", height: "72px", borderRadius: "10px", background: "var(--grey-100)", border: "2px solid var(--grey-200)", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--grey-400)" }}>
                  <Icon name="package" size={20} />
                </div>
                <div style={{ width: "72px", height: "72px", borderRadius: "10px", background: "var(--grey-100)", border: "2px solid var(--grey-200)", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--grey-400)" }}>
                  <Icon name="package" size={20} />
                </div>
              </div>
              <div style={{ height: "100%", minHeight: "300px", maxHeight: "420px", borderRadius: "14px", background: "var(--grey-100)", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--grey-400)" }}>
                <Icon name="package" size={20} style={{ width: "72px", height: "72px" }} />
              </div>
            </div>
            <div style={{ display: "grid", gap: "14px" }}>
              <div>
                <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginBottom: "10px" }}>
                  <span className="sa-badge sa-badge--success">
                    <Icon name="shield" size={20} />
                    Verified exporter
                  </span>
                  <span className="sa-badge sa-badge--info">
                    <Icon name="ok" size={20} />
                    Trade assurance eligible
                  </span>
                </div>
                <h1 style={{ fontSize: "28px", margin: "0 0 6px" }}>
                  Basmati Rice 1121 Steam
                </h1>
                <a href="/exporters/al-noor-foods" className="ic-row" style={{ color: "var(--link)", textDecoration: "none", font: "500 14px/20px var(--font-sans)" }}>
                  <Icon name="building" size={20} />
                  Al Noor Foods · Lahore, Pakistan
                </a>
              </div>
              <div className="sa-card" style={{ display: "grid", gap: "3px", padding: "16px" }}>
                <div className="sa-mono" style={{ font: "700 26px/32px var(--font-mono)" }}>
                  USD 1,180
                  <span style={{ font: "400 15px/22px var(--font-sans)", color: "var(--grey-500)" }}>
                    / MT
                  </span>
                </div>
                <span className="sa-muted" style={{ font: "400 13px/18px var(--font-sans)" }}>
                  Price breaks apply by order volume.
                </span>
                <table className="sa-table sa-table--sm" style={{ marginTop: "8px" }}>
                  <thead>
                    <tr>
                      <th>
                        Quantity
                      </th>
                      <th className="num">
                        Price / MT
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        25&ndash;99 MT
                      </td>
                      <td className="num sa-mono">
                        USD 1,180
                      </td>
                    </tr>
                    <tr>
                      <td>
                        100&ndash;299 MT
                      </td>
                      <td className="num sa-mono">
                        USD 1,120
                      </td>
                    </tr>
                    <tr>
                      <td>
                        300+ MT
                      </td>
                      <td className="num sa-mono">
                        USD 1,060
                      </td>
                    </tr>
                  </tbody>
                </table>
                <div className="sa-divider" style={{ margin: "10px 0 2px" }} />
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "12px 10px", marginTop: "2px" }}>
                  <div>
                    <div className="sa-muted" style={{ font: "400 11px/14px var(--font-sans)", textTransform: "uppercase", letterSpacing: ".04em", marginBottom: "3px" }}>
                      MOQ
                    </div>
                    <div className="sa-mono" style={{ font: "600 13px/18px var(--font-sans)" }}>
                      25 MT
                    </div>
                  </div>
                  <div>
                    <div className="sa-muted" style={{ font: "400 11px/14px var(--font-sans)", textTransform: "uppercase", letterSpacing: ".04em", marginBottom: "3px" }}>
                      Incoterm
                    </div>
                    <div className="sa-mono" style={{ font: "600 13px/18px var(--font-sans)" }}>
                      FOB Karachi
                    </div>
                  </div>
                  <div>
                    <div className="sa-muted" style={{ font: "400 11px/14px var(--font-sans)", textTransform: "uppercase", letterSpacing: ".04em", marginBottom: "3px" }}>
                      HS code
                    </div>
                    <div className="sa-mono" style={{ font: "600 13px/18px var(--font-sans)" }}>
                      1006.30
                    </div>
                  </div>
                  <div>
                    <div className="sa-muted" style={{ font: "400 11px/14px var(--font-sans)", textTransform: "uppercase", letterSpacing: ".04em", marginBottom: "3px" }}>
                      Lead time
                    </div>
                    <div className="sa-mono" style={{ font: "600 13px/18px var(--font-sans)" }}>
                      12&ndash;18 days
                    </div>
                  </div>
                  <div>
                    <div className="sa-muted" style={{ font: "400 11px/14px var(--font-sans)", textTransform: "uppercase", letterSpacing: ".04em", marginBottom: "3px" }}>
                      Packing
                    </div>
                    <div className="sa-mono" style={{ font: "600 13px/18px var(--font-sans)" }}>
                      24 MT / 20ft
                    </div>
                  </div>
                  <div>
                    <div className="sa-muted" style={{ font: "400 11px/14px var(--font-sans)", textTransform: "uppercase", letterSpacing: ".04em", marginBottom: "3px" }}>
                      Response
                    </div>
                    <div className="sa-mono" style={{ font: "600 13px/18px var(--font-sans)" }}>
                      &le; 4 hrs
                    </div>
                  </div>
                </div>
              </div>
              <div className="btn-row">
                <button className="sa-btn sa-btn--lg">
                  <Icon name="send" size={20} />
                  Request quotation
                </button>
                <button className="sa-btn sa-btn--outline sa-btn--lg">
                  <Icon name="msg" size={20} />
                  Ask a question
                </button>
                <button className="sa-iconbtn sa-iconbtn--outline" style={{ width: "var(--control-lg)", height: "var(--control-lg)" }} aria-label="Save product" aria-pressed="false">
                  <Icon name="heart" size={20} />
                </button>
              </div>
            </div>
          </div>
          <div className="sa-tabs" role="tablist" style={{ marginTop: "48px" }}>
            <button className="sa-tab" role="tab" aria-selected="true">
              Overview
            </button>
            <button className="sa-tab" role="tab" aria-selected="false">
              Documents
              {' '}
              <span className="sa-badge sa-badge--pill">
                8
              </span>
            </button>
            <button className="sa-tab" role="tab" aria-selected="false">
              Exporter
            </button>
            <button className="sa-tab" role="tab" aria-selected="false">
              Shipping & payment
            </button>
            <button className="sa-tab" role="tab" aria-selected="false">
              Reviews
              {' '}
              <span className="sa-badge sa-badge--pill">
                23
              </span>
            </button>
          </div>
          <div className="grid-2" style={{ gap: "48px", marginTop: "28px", alignItems: "start" }}>
            <div>
              <h3 style={{ margin: "0 0 12px" }}>
                Description
              </h3>
              <p style={{ font: "400 16px/26px var(--font-sans)", color: "var(--grey-700)", margin: "0 0 24px" }}>
                1121 Steam basmati, aged 12 months for extended grain length and aroma. Double-polished, sortex-cleaned, less than 1% broken. Packed to order in 25 kg or 1,000 kg bags. Suitable for HORECA and retail repacking.
              </p>
              <h3 style={{ margin: "0 0 12px" }}>
                Specifications
              </h3>
              <table className="sa-table">
                <tbody>
                  <tr>
                    <td>
                      Average grain length
                    </td>
                    <td className="num sa-mono">
                      8.3 mm
                    </td>
                  </tr>
                  <tr>
                    <td>
                      Broken (%)
                    </td>
                    <td className="num sa-mono">
                      &lt; 1%
                    </td>
                  </tr>
                  <tr>
                    <td>
                      Moisture
                    </td>
                    <td className="num sa-mono">
                      &lt; 13%
                    </td>
                  </tr>
                  <tr>
                    <td>
                      Admixture
                    </td>
                    <td className="num sa-mono">
                      &lt; 0.5%
                    </td>
                  </tr>
                  <tr>
                    <td>
                      Shelf life
                    </td>
                    <td className="num sa-mono">
                      24 months
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="sa-card">
              <h3 style={{ font: "600 17px/24px var(--font-sans)", margin: "0 0 14px" }}>
                Certifications
              </h3>
              <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                <span className="sa-tag">
                  <Icon name="verified" size={20} />
                  ISO 22000
                </span>
                <span className="sa-tag">
                  <Icon name="verified" size={20} />
                  Halal
                </span>
                <span className="sa-tag">
                  <Icon name="verified" size={20} />
                  HACCP
                </span>
                <span className="sa-tag">
                  <Icon name="verified" size={20} />
                  Phytosanitary
                </span>
              </div>
              <div className="sa-divider" />
              <h3 style={{ font: "600 17px/24px var(--font-sans)", margin: "0 0 6px" }}>
                Payment terms
              </h3>
              <p className="sa-muted" style={{ margin: "0", font: "400 14px/20px var(--font-sans)" }}>
                30% advance, 70% against copy of bill of lading. LC at sight accepted above 100 MT.
              </p>
            </div>
          </div>
          <div style={{ marginTop: "28px", display: "grid", gap: "8px", maxWidth: "640px" }}>
            <a className="sa-doc" href="#">
              <span className="sa-doc__icon">
                <Icon name="file" size={20} />
              </span>
              <span className="sa-doc__meta">
                <span className="sa-doc__name" style={{ display: "block" }}>
                  ISO-22000-certificate-2026.pdf
                </span>
                <span className="sa-doc__sub" style={{ display: "block" }}>
                  Certificate · 1.2 MB · 14 Mar 2026
                </span>
              </span>
              <span className="sa-badge sa-badge--success">
                <Icon name="ok" size={20} />
                Valid
              </span>
              <Icon name="download" size={20} />
            </a>
            <a className="sa-doc" href="#">
              <span className="sa-doc__icon">
                <Icon name="file" size={20} />
              </span>
              <span className="sa-doc__meta">
                <span className="sa-doc__name" style={{ display: "block" }}>
                  Commercial-invoice-sample.pdf
                </span>
                <span className="sa-doc__sub" style={{ display: "block" }}>
                  Commercial invoice · 240 KB · sample
                </span>
              </span>
              <span className="sa-badge sa-badge--outline">
                <Icon name="lock" size={20} />
                Verified importers
              </span>
            </a>
            <a className="sa-doc" href="#">
              <span className="sa-doc__icon">
                <Icon name="file" size={20} />
              </span>
              <span className="sa-doc__meta">
                <span className="sa-doc__name" style={{ display: "block" }}>
                  Phytosanitary-2025.pdf
                </span>
                <span className="sa-doc__sub" style={{ display: "block" }}>
                  Certificate · 880 KB
                </span>
              </span>
              <span className="sa-badge sa-badge--warning">
                <Icon name="warn" size={20} />
                Expired 01 Jan 2026
              </span>
            </a>
            <a className="sa-doc" href="#">
              <span className="sa-doc__icon">
                <Icon name="file" size={20} />
              </span>
              <span className="sa-doc__meta">
                <span className="sa-doc__name" style={{ display: "block" }}>
                  Packing-list-template.pdf
                </span>
                <span className="sa-doc__sub" style={{ display: "block" }}>
                  Packing list · 180 KB · sample
                </span>
              </span>
              <span className="sa-badge sa-badge--success">
                <Icon name="ok" size={20} />
                Valid
              </span>
              <Icon name="download" size={20} />
            </a>
          </div>
          <div className="sa-card" style={{ marginTop: "28px", display: "flex", gap: "20px", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap" }}>
            <div style={{ display: "flex", gap: "14px", alignItems: "center" }}>
              <span className="sa-avatar sa-avatar--sq sa-avatar--lg">
                AN
              </span>
              <div>
                <h3 style={{ font: "600 17px/24px var(--font-sans)", margin: "0" }}>
                  Al Noor Foods
                </h3>
                <span className="sa-muted ic-row" style={{ font: "400 14px/20px var(--font-sans)" }}>
                  <Icon name="pin" size={20} />
                  Lahore, Pakistan &middot; Manufacturer &middot; 11 years
                </span>
              </div>
            </div>
            <div style={{ display: "flex", gap: "28px", flexWrap: "wrap" }}>
              <span className="ic-row" style={{ font: "500 14px/20px var(--font-sans)" }}>
                <Icon name="star" size={20} />
                4.8 average rating
              </span>
              <span className="ic-row" style={{ font: "500 14px/20px var(--font-sans)" }}>
                <Icon name="clock" size={20} />
                &le; 4 hr response time
              </span>
              <span className="ic-row" style={{ font: "500 14px/20px var(--font-sans)" }}>
                <Icon name="shield" size={20} />
                4-level verified
              </span>
            </div>
            <a className="sa-btn sa-btn--outline" href="/exporters/al-noor-foods">
              View profile
              <Icon name="arrow-right" size={20} />
            </a>
          </div>
          <div style={{ marginTop: "28px", display: "grid", gap: "16px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <h3 style={{ margin: "0" }}>
                Buyer reviews
              </h3>
              <span className="sa-muted ic-row" style={{ font: "500 14px/20px var(--font-sans)" }}>
                <Icon name="star" size={20} />
                4.8 out of 5 &middot; 23 reviews
              </span>
            </div>
            <div className="grid-3">
              <div className="sa-card" style={{ display: "grid", gap: "8px" }}>
                <span className="ic-row" style={{ color: "var(--warning-text,#9A6700)" }}>
                  <Icon name="star" size={20} />
                  <Icon name="star" size={20} />
                  <Icon name="star" size={20} />
                  <Icon name="star" size={20} />
                  <Icon name="star" size={20} />
                </span>
                <p style={{ margin: "0", font: "400 14px/22px var(--font-sans)", color: "var(--grey-700)" }}>
                  Consistent grain quality across three shipments. Documents matched every time.
                </p>
                <span className="sa-muted" style={{ font: "400 13px/18px var(--font-sans)" }}>
                  Importer &middot; UAE
                </span>
              </div>
              <div className="sa-card" style={{ display: "grid", gap: "8px" }}>
                <span className="ic-row" style={{ color: "var(--warning-text,#9A6700)" }}>
                  <Icon name="star" size={20} />
                  <Icon name="star" size={20} />
                  <Icon name="star" size={20} />
                  <Icon name="star" size={20} />
                  <Icon name="star" size={20} />
                </span>
                <p style={{ margin: "0", font: "400 14px/22px var(--font-sans)", color: "var(--grey-700)" }}>
                  Fast replies and a clean negotiation thread. Samples arrived as described.
                </p>
                <span className="sa-muted" style={{ font: "400 13px/18px var(--font-sans)" }}>
                  Importer &middot; UK
                </span>
              </div>
              <div className="sa-card" style={{ display: "grid", gap: "8px" }}>
                <span className="ic-row" style={{ color: "var(--warning-text,#9A6700)" }}>
                  <Icon name="star" size={20} />
                  <Icon name="star" size={20} />
                  <Icon name="star" size={20} />
                  <Icon name="star" size={20} />
                  <Icon name="star" size={20} />
                </span>
                <p style={{ margin: "0", font: "400 14px/22px var(--font-sans)", color: "var(--grey-700)" }}>
                  Packing list and phytosanitary certificate were accurate on arrival.
                </p>
                <span className="sa-muted" style={{ font: "400 13px/18px var(--font-sans)" }}>
                  Importer &middot; Kenya
                </span>
              </div>
            </div>
          </div>
        </div>
        <section style={{ padding: "72px 0 80px", background: "#fff", borderTop: "1px solid var(--grey-100)" }}>
          <div className="wrap">
            <h2 style={{ margin: "0 0 20px" }}>
              More from Al Noor Foods
            </h2>
            <div className="grid-4">
              <a href="/catalog/basmati-rice-1121-steam" className="sa-card sa-card--flush sa-card--link" style={{ padding: "0", textDecoration: "none" }}>
                <div className="sa-card__media">
                  <Icon name="package" size={20} />
                </div>
                <div className="sa-card__body">
                  <span className="sa-badge sa-badge--success ic-row">
                    <Icon name="shield" size={20} />
                    Verified · 4 levels
                  </span>
                  <h3 style={{ font: "600 18px/26px var(--font-sans)", margin: "2px 0 0" }}>
                    Sella Parboiled Rice
                  </h3>
                  <span className="sa-muted" style={{ font: "400 14px/20px var(--font-sans)" }}>
                    Al Noor Foods · Lahore, Pakistan
                  </span>
                  <div className="sa-mono" style={{ font: "600 16px/24px var(--font-mono)", marginTop: "2px" }}>
                    From USD 960 / MT
                  </div>
                  <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginTop: "4px" }}>
                    <span className="sa-badge sa-badge--outline sa-mono">
                      MOQ 25 MT
                    </span>
                    <span className="sa-badge sa-badge--outline sa-mono">
                      FOB
                    </span>
                    <span className="sa-badge sa-badge--info">
                      <Icon name="file" size={20} />
                      7 documents
                    </span>
                  </div>
                </div>
              </a>
              <a href="/catalog/basmati-rice-1121-steam" className="sa-card sa-card--flush sa-card--link" style={{ padding: "0", textDecoration: "none" }}>
                <div className="sa-card__media">
                  <Icon name="package" size={20} />
                </div>
                <div className="sa-card__body">
                  <span className="sa-badge sa-badge--success ic-row">
                    <Icon name="shield" size={20} />
                    Verified · 4 levels
                  </span>
                  <h3 style={{ font: "600 18px/26px var(--font-sans)", margin: "2px 0 0" }}>
                    Long Grain White Rice 5%
                  </h3>
                  <span className="sa-muted" style={{ font: "400 14px/20px var(--font-sans)" }}>
                    Al Noor Foods · Lahore, Pakistan
                  </span>
                  <div className="sa-mono" style={{ font: "600 16px/24px var(--font-mono)", marginTop: "2px" }}>
                    From USD 890 / MT
                  </div>
                  <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginTop: "4px" }}>
                    <span className="sa-badge sa-badge--outline sa-mono">
                      MOQ 25 MT
                    </span>
                    <span className="sa-badge sa-badge--outline sa-mono">
                      CIF
                    </span>
                    <span className="sa-badge sa-badge--info">
                      <Icon name="file" size={20} />
                      8 documents
                    </span>
                  </div>
                </div>
              </a>
              <a href="/catalog/basmati-rice-1121-steam" className="sa-card sa-card--flush sa-card--link" style={{ padding: "0", textDecoration: "none" }}>
                <div className="sa-card__media">
                  <Icon name="package" size={20} />
                </div>
                <div className="sa-card__body">
                  <span className="sa-badge sa-badge--success ic-row">
                    <Icon name="shield" size={20} />
                    Verified · 4 levels
                  </span>
                  <h3 style={{ font: "600 18px/26px var(--font-sans)", margin: "2px 0 0" }}>
                    Brown Basmati Rice, organic
                  </h3>
                  <span className="sa-muted" style={{ font: "400 14px/20px var(--font-sans)" }}>
                    Al Noor Foods · Lahore, Pakistan
                  </span>
                  <div className="sa-mono" style={{ font: "600 16px/24px var(--font-mono)", marginTop: "2px" }}>
                    From USD 1,340 / MT
                  </div>
                  <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginTop: "4px" }}>
                    <span className="sa-badge sa-badge--outline sa-mono">
                      MOQ 10 MT
                    </span>
                    <span className="sa-badge sa-badge--outline sa-mono">
                      CIF
                    </span>
                    <span className="sa-badge sa-badge--info">
                      <Icon name="file" size={20} />
                      9 documents
                    </span>
                  </div>
                </div>
              </a>
              <a href="/catalog/basmati-rice-1121-steam" className="sa-card sa-card--flush sa-card--link" style={{ padding: "0", textDecoration: "none" }}>
                <div className="sa-card__media">
                  <Icon name="package" size={20} />
                </div>
                <div className="sa-card__body">
                  <span className="sa-badge sa-badge--success ic-row">
                    <Icon name="shield" size={20} />
                    Verified · 4 levels
                  </span>
                  <h3 style={{ font: "600 18px/26px var(--font-sans)", margin: "2px 0 0" }}>
                    Basmati 386, Sella
                  </h3>
                  <span className="sa-muted" style={{ font: "400 14px/20px var(--font-sans)" }}>
                    Al Noor Foods · Lahore, Pakistan
                  </span>
                  <div className="sa-mono" style={{ font: "600 16px/24px var(--font-mono)", marginTop: "2px" }}>
                    From USD 1,020 / MT
                  </div>
                  <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginTop: "4px" }}>
                    <span className="sa-badge sa-badge--outline sa-mono">
                      MOQ 25 MT
                    </span>
                    <span className="sa-badge sa-badge--outline sa-mono">
                      FOB
                    </span>
                    <span className="sa-badge sa-badge--info">
                      <Icon name="file" size={20} />
                      6 documents
                    </span>
                  </div>
                </div>
              </a>
            </div>
          </div>
        </section>
      </main>
      <footer className="sa-footer">
        <div className="wrap" style={{ display: "flex", gap: "56px", flexWrap: "wrap", alignItems: "flex-start", justifyContent: "space-between" }}>
          <div style={{ maxWidth: "300px", display: "grid", gap: "12px" }}>
            <BrandLogo />
            <span>
              Find verified exporters, request quotations and negotiate with every document in one place.
            </span>
            <div style={{ display: "flex", gap: "10px" }}>
              <span className="sa-iconbtn sa-iconbtn--sm" style={{ pointerEvents: "none" }}>
                <Icon name="globe" size={20} />
              </span>
              <span className="sa-iconbtn sa-iconbtn--sm" style={{ pointerEvents: "none" }}>
                <Icon name="mail" size={20} />
              </span>
            </div>
          </div>
          <div style={{ display: "flex", gap: "56px", flexWrap: "wrap" }}>
            <span style={{ display: "grid", gap: "10px" }}>
              <strong style={{ color: "var(--chrome-text)" }}>
                Marketplace
              </strong>
              <a href="/catalog">
                Catalog
              </a>
              <a href="/exporters/indus-rice-mills">
                Exporters
              </a>
              <a href="/rfqs/new">
                Post an RFQ
              </a>
              <a href="#">
                How it works
              </a>
            </span>
            <span style={{ display: "grid", gap: "10px" }}>
              <strong style={{ color: "var(--chrome-text)" }}>
                Company
              </strong>
              <a href="#">
                About
              </a>
              <a href="#">
                Trust and verification
              </a>
              <a href="#">
                Contact
              </a>
            </span>
            <span style={{ display: "grid", gap: "10px" }}>
              <strong style={{ color: "var(--chrome-text)" }}>
                Legal
              </strong>
              <a href="#">
                Privacy
              </a>
              <a href="#">
                Terms
              </a>
              <a href="/settings">
                Security
              </a>
            </span>
          </div>
        </div>
        <div className="wrap" style={{ marginTop: "32px", paddingTop: "24px", borderTop: "1px solid var(--grey-200)", display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "12px" }}>
          <span>
            &copy; 2026 SAUDARO. All rights reserved.
          </span>
          <span>
            Made for importers and exporters trading with proof.
          </span>
        </div>
      </footer>
    </>
  );
}
