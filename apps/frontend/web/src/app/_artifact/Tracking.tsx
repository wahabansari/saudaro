import { Icon } from '@/icons';
import { BrandLogo } from '@/components/ui/BrandLogo';
import './tracking.css';

// Generated from the design canvas page "Tracking" by convert-artifact-v2. Do not hand-edit; re-run the generator.
export default function Tracking() {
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
                RFQs
                <Icon name="chevron-down-duo" size={20} />
              </button>
              <div className="sa-megamenu sa-dropmenu">
                <div className="sa-mega__panel">
                  <div className="sa-mega__group">
                    <a href="/rfqs">
                      My RFQs
                    </a>
                    <a href="/rfqs/new">
                      Post a new RFQ
                    </a>
                    <a href="/catalog">
                      RFQ templates
                    </a>
                    <a href="/catalog">
                      Draft RFQs
                    </a>
                    <a href="/catalog">
                      Quotation history
                    </a>
                    <a href="/catalog">
                      Closed RFQs
                    </a>
                  </div>
                </div>
              </div>
            </div>
            <div className="sa-megawrap">
              <button type="button" className="sa-nav__link ic-row" aria-haspopup="true">
                Negotiations
                <Icon name="chevron-down-duo" size={20} />
              </button>
              <div className="sa-megamenu sa-dropmenu">
                <div className="sa-mega__panel">
                  <div className="sa-mega__group">
                    <a href="/negotiation">
                      Active negotiations
                    </a>
                    <a href="/catalog">
                      Awaiting my response
                    </a>
                    <a href="/negotiation">
                      Negotiation guidelines
                    </a>
                    <a href="/catalog">
                      Dispute resolution
                    </a>
                    <a href="/catalog">
                      Completed deals
                    </a>
                  </div>
                </div>
              </div>
            </div>
            <div className="sa-megawrap">
              <button type="button" className="sa-nav__link ic-row" aria-current="page" aria-haspopup="true">
                Tracking
                <Icon name="chevron-down-duo" size={20} />
              </button>
              <div className="sa-megamenu sa-dropmenu">
                <div className="sa-mega__panel">
                  <div className="sa-mega__group">
                    <a href="/catalog">
                      All shipments
                    </a>
                    <a href="/catalog">
                      In production
                    </a>
                    <a href="/catalog">
                      In transit
                    </a>
                    <a href="/catalog">
                      Customs documents
                    </a>
                    <a href="/catalog">
                      Delivery exceptions
                    </a>
                    <a href="/catalog">
                      Delivered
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
            <a href="/catalog" className="sa-iconbtn" aria-label="Notifications">
              <Icon name="bell" size={20} />
            </a>
            <a href="/catalog" aria-label="Account">
              <span className="sa-avatar">
                MW
              </span>
            </a>
          </div>
        </div>
      </header>
      <main id="main">
        <div style={{ padding: "40px 0 24px", background: "#fff", borderBottom: "1px solid var(--grey-200)" }}>
          <div className="wrap" style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: "16px" }}>
            <div>
              <h1 style={{ fontSize: "34px" }}>
                Tracking
              </h1>
              <p className="sa-muted" style={{ margin: "8px 0 0", font: "400 16px/24px var(--font-sans)" }}>
                Every confirmed deal, from production to customs clearance, in one place.
              </p>
            </div>
            <div className="grid-auto" style={{ gridTemplateColumns: "repeat(3,auto)", gap: "28px" }}>
              <div className="hero-stat">
                <b style={{ color: "var(--primary-900)" }}>
                  6
                </b>
                <span>
                  Shipments in transit
                </span>
              </div>
              <div className="hero-stat">
                <b style={{ color: "var(--primary-900)" }}>
                  2
                </b>
                <span>
                  Awaiting customs
                </span>
              </div>
              <div className="hero-stat">
                <b style={{ color: "var(--primary-900)" }}>
                  18
                </b>
                <span>
                  Delivered this year
                </span>
              </div>
            </div>
          </div>
        </div>
        <div className="wrap" style={{ padding: "32px 0 80px" }}>
          <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginBottom: "24px" }}>
            <button className="sa-chip" aria-pressed="true">
              All (26)
            </button>
            <button className="sa-chip" aria-pressed="false">
              <Icon name="factory" size={20} />
              Production (4)
            </button>
            <button className="sa-chip" aria-pressed="false">
              <Icon name="ship" size={20} />
              In transit (6)
            </button>
            <button className="sa-chip" aria-pressed="false">
              <Icon name="archive" size={20} />
              Customs (2)
            </button>
            <button className="sa-chip" aria-pressed="false">
              <Icon name="ok" size={20} />
              Delivered (18)
            </button>
          </div>
          <div className="grid-3">
            <div className="sa-card" style={{ display: "grid", gap: "14px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                <div>
                  <span className="sa-mono" style={{ font: "400 12px/16px var(--font-mono)", color: "var(--grey-500)" }}>
                    QT-2026-0398
                  </span>
                  <h3 style={{ font: "600 17px/24px var(--font-sans)", margin: "4px 0 0" }}>
                    Dehydrated red onion flakes, 25 kg
                  </h3>
                  <span className="sa-muted" style={{ font: "400 13px/18px var(--font-sans)" }}>
                    Harvest Lane Ltd &middot; Lahore &rarr; Felixstowe
                  </span>
                </div>
                <span className="sa-badge sa-badge--info ic-row">
                  <Icon name="ship" size={20} />
                  In transit
                </span>
              </div>
              <div className="ic-row sa-muted" style={{ font: "400 13px/18px var(--font-sans)", justifyContent: "space-between", width: "100%" }}>
                <span className="ic-row">
                  <Icon name="pin" size={20} />
                  Karachi, PK
                </span>
                <Icon name="arrow-right" size={20} />
                <span className="ic-row">
                  <Icon name="pin" size={20} />
                  Felixstowe, UK
                </span>
              </div>
              <div className="sa-progress" role="progressbar" aria-valuenow={62} aria-valuemin={0} aria-valuemax={100}>
                <div className="sa-progress__bar" style={{ width: "62%" }} />
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span className="sa-muted" style={{ font: "400 13px/18px var(--font-sans)" }}>
                  ETA 04 Dec 2026 &middot; 6 documents
                </span>
                <button className="sa-btn sa-btn--outline sa-btn--sm">
                  View details
                  <Icon name="arrow-right" size={20} />
                </button>
              </div>
            </div>
            <div className="sa-card" style={{ display: "grid", gap: "14px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                <div>
                  <span className="sa-mono" style={{ font: "400 12px/16px var(--font-mono)", color: "var(--grey-500)" }}>
                    QT-2026-0405
                  </span>
                  <h3 style={{ font: "600 17px/24px var(--font-sans)", margin: "4px 0 0" }}>
                    Cotton knit fabric, 180 GSM
                  </h3>
                  <span className="sa-muted" style={{ font: "400 13px/18px var(--font-sans)" }}>
                    Nordic Textile GmbH
                  </span>
                </div>
                <span className="sa-badge sa-badge--warning ic-row">
                  <Icon name="archive" size={20} />
                  Customs clearance
                </span>
              </div>
              <div className="ic-row sa-muted" style={{ font: "400 13px/18px var(--font-sans)", justifyContent: "space-between", width: "100%" }}>
                <span className="ic-row">
                  <Icon name="pin" size={20} />
                  Faisalabad, PK
                </span>
                <Icon name="arrow-right" size={20} />
                <span className="ic-row">
                  <Icon name="pin" size={20} />
                  Hamburg, DE
                </span>
              </div>
              <div className="sa-progress" role="progressbar" aria-valuenow={85} aria-valuemin={0} aria-valuemax={100}>
                <div className="sa-progress__bar" style={{ width: "85%" }} />
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span className="sa-muted" style={{ font: "400 13px/18px var(--font-sans)" }}>
                  ETA 27 Nov 2026 &middot; 9 documents
                </span>
                <button className="sa-btn sa-btn--outline sa-btn--sm">
                  View details
                  <Icon name="arrow-right" size={20} />
                </button>
              </div>
            </div>
            <div className="sa-card" style={{ display: "grid", gap: "14px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                <div>
                  <span className="sa-mono" style={{ font: "400 12px/16px var(--font-mono)", color: "var(--grey-500)" }}>
                    QT-2026-0412
                  </span>
                  <h3 style={{ font: "600 17px/24px var(--font-sans)", margin: "4px 0 0" }}>
                    Basmati Rice 1121 Steam, 300 MT
                  </h3>
                  <span className="sa-muted" style={{ font: "400 13px/18px var(--font-sans)" }}>
                    Gulf Foods Trading
                  </span>
                </div>
                <span className="sa-badge sa-badge--neutral ic-row">
                  <Icon name="factory" size={20} />
                  In production
                </span>
              </div>
              <div className="ic-row sa-muted" style={{ font: "400 13px/18px var(--font-sans)", justifyContent: "space-between", width: "100%" }}>
                <span className="ic-row">
                  <Icon name="pin" size={20} />
                  Lahore, PK
                </span>
                <Icon name="arrow-right" size={20} />
                <span className="ic-row">
                  <Icon name="pin" size={20} />
                  Jebel Ali, UAE
                </span>
              </div>
              <div className="sa-progress" role="progressbar" aria-valuenow={18} aria-valuemin={0} aria-valuemax={100}>
                <div className="sa-progress__bar" style={{ width: "18%" }} />
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span className="sa-muted" style={{ font: "400 13px/18px var(--font-sans)" }}>
                  ETA 22 Dec 2026 &middot; 4 documents
                </span>
                <button className="sa-btn sa-btn--outline sa-btn--sm">
                  View details
                  <Icon name="arrow-right" size={20} />
                </button>
              </div>
            </div>
            <div className="sa-card" style={{ display: "grid", gap: "14px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                <div>
                  <span className="sa-mono" style={{ font: "400 12px/16px var(--font-mono)", color: "var(--grey-500)" }}>
                    QT-2026-0380
                  </span>
                  <h3 style={{ font: "600 17px/24px var(--font-sans)", margin: "4px 0 0" }}>
                    Stainless steel cutlery, 24 pcs set
                  </h3>
                  <span className="sa-muted" style={{ font: "400 13px/18px var(--font-sans)" }}>
                    Harbourline Imports
                  </span>
                </div>
                <span className="sa-badge sa-badge--info ic-row">
                  <Icon name="ship" size={20} />
                  In transit
                </span>
              </div>
              <div className="ic-row sa-muted" style={{ font: "400 13px/18px var(--font-sans)", justifyContent: "space-between", width: "100%" }}>
                <span className="ic-row">
                  <Icon name="pin" size={20} />
                  Karachi, PK
                </span>
                <Icon name="arrow-right" size={20} />
                <span className="ic-row">
                  <Icon name="pin" size={20} />
                  Sydney, AU
                </span>
              </div>
              <div className="sa-progress" role="progressbar" aria-valuenow={44} aria-valuemin={0} aria-valuemax={100}>
                <div className="sa-progress__bar" style={{ width: "44%" }} />
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span className="sa-muted" style={{ font: "400 13px/18px var(--font-sans)" }}>
                  ETA 14 Dec 2026 &middot; 8 documents
                </span>
                <button className="sa-btn sa-btn--outline sa-btn--sm">
                  View details
                  <Icon name="arrow-right" size={20} />
                </button>
              </div>
            </div>
            <div className="sa-card" style={{ display: "grid", gap: "14px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                <div>
                  <span className="sa-mono" style={{ font: "400 12px/16px var(--font-mono)", color: "var(--grey-500)" }}>
                    QT-2026-0391
                  </span>
                  <h3 style={{ font: "600 17px/24px var(--font-sans)", margin: "4px 0 0" }}>
                    Himalayan pink salt, food grade
                  </h3>
                  <span className="sa-muted" style={{ font: "400 13px/18px var(--font-sans)" }}>
                    Lion City Foods Pte
                  </span>
                </div>
                <span className="sa-badge sa-badge--success ic-row">
                  <Icon name="ok" size={20} />
                  Delivered
                </span>
              </div>
              <div className="ic-row sa-muted" style={{ font: "400 13px/18px var(--font-sans)", justifyContent: "space-between", width: "100%" }}>
                <span className="ic-row">
                  <Icon name="pin" size={20} />
                  Peshawar, PK
                </span>
                <Icon name="arrow-right" size={20} />
                <span className="ic-row">
                  <Icon name="pin" size={20} />
                  Singapore, SG
                </span>
              </div>
              <div className="sa-progress" role="progressbar" aria-valuenow={100} aria-valuemin={0} aria-valuemax={100}>
                <div className="sa-progress__bar" style={{ width: "100%" }} />
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span className="sa-muted" style={{ font: "400 13px/18px var(--font-sans)" }}>
                  ETA Delivered &middot; 7 documents
                </span>
                <button className="sa-btn sa-btn--outline sa-btn--sm">
                  View details
                  <Icon name="arrow-right" size={20} />
                </button>
              </div>
            </div>
            <div className="sa-card" style={{ display: "grid", gap: "14px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                <div>
                  <span className="sa-mono" style={{ font: "400 12px/16px var(--font-mono)", color: "var(--grey-500)" }}>
                    QT-2026-0376
                  </span>
                  <h3 style={{ font: "600 17px/24px var(--font-sans)", margin: "4px 0 0" }}>
                    Leather work gloves, cowhide size L
                  </h3>
                  <span className="sa-muted" style={{ font: "400 13px/18px var(--font-sans)" }}>
                    Sialkot Safety Gear
                  </span>
                </div>
                <span className="sa-badge sa-badge--info ic-row">
                  <Icon name="ship" size={20} />
                  In transit
                </span>
              </div>
              <div className="ic-row sa-muted" style={{ font: "400 13px/18px var(--font-sans)", justifyContent: "space-between", width: "100%" }}>
                <span className="ic-row">
                  <Icon name="pin" size={20} />
                  Karachi, PK
                </span>
                <Icon name="arrow-right" size={20} />
                <span className="ic-row">
                  <Icon name="pin" size={20} />
                  Rotterdam, NL
                </span>
              </div>
              <div className="sa-progress" role="progressbar" aria-valuenow={54} aria-valuemin={0} aria-valuemax={100}>
                <div className="sa-progress__bar" style={{ width: "54%" }} />
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span className="sa-muted" style={{ font: "400 13px/18px var(--font-sans)" }}>
                  ETA 09 Dec 2026 &middot; 5 documents
                </span>
                <button className="sa-btn sa-btn--outline sa-btn--sm">
                  View details
                  <Icon name="arrow-right" size={20} />
                </button>
              </div>
            </div>
          </div>
        </div>
        <section style={{ padding: "80px 0", background: "#fff", borderTop: "1px solid var(--grey-100)" }}>
          <div className="wrap">
            <div style={{ maxWidth: "620px", margin: "0 auto 40px", textAlign: "center" }}>
              <h2 style={{ margin: "0 0 10px" }}>
                A closer look
              </h2>
              <p className="sa-muted" style={{ margin: "0", font: "400 17px/26px var(--font-sans)" }}>
                The shipment currently in customs clearance.
              </p>
            </div>
            <div className="sa-card" style={{ display: "grid", gridTemplateColumns: "1fr 340px", gap: "32px" }}>
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "18px" }}>
                  <div>
                    <span className="sa-mono" style={{ font: "400 12px/16px var(--font-mono)", color: "var(--grey-500)" }}>
                      QT-2026-0405
                    </span>
                    <h3 style={{ font: "600 20px/28px var(--font-sans)", margin: "4px 0 0" }}>
                      Cotton knit fabric, 180 GSM &middot; 22 MT
                    </h3>
                  </div>
                  <span className="sa-badge sa-badge--warning ic-row">
                    <Icon name="archive" size={20} />
                    Customs clearance
                  </span>
                </div>
                <ol className="sa-timeline">
                  <li className="sa-tl sa-tl--done">
                    <span className="sa-tl__dot">
                      <Icon name="check" size={20} />
                    </span>
                    <div>
                      <div className="sa-tl__title">
                        Deal confirmed
                      </div>
                      <div className="sa-tl__meta">
                        02 Nov 2026 &middot; Nordic Textile GmbH
                      </div>
                    </div>
                  </li>
                  <li className="sa-tl sa-tl--done">
                    <span className="sa-tl__dot">
                      <Icon name="check" size={20} />
                    </span>
                    <div>
                      <div className="sa-tl__title">
                        Production complete
                      </div>
                      <div className="sa-tl__meta">
                        14 Nov 2026 &middot; quality report attached
                      </div>
                    </div>
                  </li>
                  <li className="sa-tl sa-tl--done">
                    <span className="sa-tl__dot">
                      <Icon name="check" size={20} />
                    </span>
                    <div>
                      <div className="sa-tl__title">
                        Shipment departed Karachi
                      </div>
                      <div className="sa-tl__meta">
                        18 Nov 2026 &middot; Vessel MSC Anya
                      </div>
                    </div>
                  </li>
                  <li className="sa-tl sa-tl--now">
                    <span className="sa-tl__dot">
                      <Icon name="archive" size={20} />
                    </span>
                    <div>
                      <div className="sa-tl__title">
                        Customs clearance &middot; Hamburg
                        {' '}
                        <span className="sa-badge sa-badge--info">
                          In progress
                        </span>
                      </div>
                      <div className="sa-tl__text">
                        Documents submitted, awaiting inspection slot.
                      </div>
                    </div>
                  </li>
                  <li className="sa-tl">
                    <span className="sa-tl__dot">
                      <Icon name="truck" size={20} />
                    </span>
                    <div>
                      <div className="sa-tl__title">
                        Final delivery
                      </div>
                      <div className="sa-tl__meta">
                        Expected 27 Nov 2026
                      </div>
                    </div>
                  </li>
                </ol>
              </div>
              <div style={{ display: "grid", gap: "16px", alignSelf: "start" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  <span className="sa-avatar sa-avatar--sq">
                    NT
                  </span>
                  <div>
                    <div style={{ font: "600 14px/20px var(--font-sans)" }}>
                      Nordic Textile GmbH
                    </div>
                    <span className="sa-badge sa-badge--success ic-row">
                      <Icon name="shield" size={20} />
                      Verified · 3 levels
                    </span>
                  </div>
                </div>
                <div className="sa-divider" style={{ margin: "0" }} />
                <strong style={{ font: "600 14px/20px var(--font-sans)" }}>
                  Shipment documents
                </strong>
                <a className="sa-doc" href="#">
                  <span className="sa-doc__icon">
                    <Icon name="file" size={20} />
                  </span>
                  <span className="sa-doc__meta">
                    <span className="sa-doc__name" style={{ display: "block" }}>
                      Bill-of-lading.pdf
                    </span>
                    <span className="sa-doc__sub" style={{ display: "block" }}>
                      BL &middot; 320 KB
                    </span>
                  </span>
                  <span className="sa-badge sa-badge--success ic-row">
                    <Icon name="ok" size={20} />
                    Valid
                  </span>
                </a>
                <a className="sa-doc" href="#">
                  <span className="sa-doc__icon">
                    <Icon name="file" size={20} />
                  </span>
                  <span className="sa-doc__meta">
                    <span className="sa-doc__name" style={{ display: "block" }}>
                      Commercial-invoice.pdf
                    </span>
                    <span className="sa-doc__sub" style={{ display: "block" }}>
                      Invoice &middot; 180 KB
                    </span>
                  </span>
                  <span className="sa-badge sa-badge--success ic-row">
                    <Icon name="ok" size={20} />
                    Valid
                  </span>
                </a>
                <a className="sa-doc" href="#">
                  <span className="sa-doc__icon">
                    <Icon name="file" size={20} />
                  </span>
                  <span className="sa-doc__meta">
                    <span className="sa-doc__name" style={{ display: "block" }}>
                      OEKO-TEX-certificate.pdf
                    </span>
                    <span className="sa-doc__sub" style={{ display: "block" }}>
                      Certificate &middot; 540 KB
                    </span>
                  </span>
                  <span className="sa-badge sa-badge--success ic-row">
                    <Icon name="ok" size={20} />
                    Valid
                  </span>
                </a>
                <button className="sa-btn sa-btn--outline">
                  Message Nordic Textile
                  <Icon name="msg" size={20} />
                </button>
              </div>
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
