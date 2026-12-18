import XCTest
@testable import AdyenPlugin

final class AdyenPluginTests: XCTestCase {
    func testEnvironmentNamesRoundTrip() {
        for environment in AdyenEnvironment.allCases {
            XCTAssertEqual(AdyenEnvironment.from(string: environment.stringValue), environment)
        }
        XCTAssertNil(AdyenEnvironment.from(string: "unknown"))
    }

    func testMissingCardBrandsProduceEmptyBridgePayload() {
        let payload = CardBrandSerializer.serialize(brands: nil)
        XCTAssertEqual((payload["cardBrands"] as? [Any])?.count, 0)
        XCTAssertEqual((payload["primaryBrand"] as? [String: Any])?.count, 0)
        XCTAssertTrue(JSONSerialization.isValidJSONObject(payload))
    }
}
