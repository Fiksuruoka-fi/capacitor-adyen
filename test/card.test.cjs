const assert = require('node:assert/strict');
const { test } = require('node:test');

test('native card forwards options, updates its view on submit and removes listeners', async (t) => {
  const events = new Map();
  const native = {
    addListener(name, handler) {
      events.set(name, handler);
      return { remove: () => events.delete(name) };
    },
    presentCardComponent: t.mock.fn(),
    hideComponent: t.mock.fn(),
  };
  class WebCard {
    state = {};
    constructor(core, props) {
      this.props = props;
    }
    setState(changes) {
      Object.assign(this.state, changes);
    }
    mount() {
      return this;
    }
    unmount() {
      return this;
    }
  }

  t.mock.module('@adyen/adyen-web', { exports: { Card: WebCard } });
  t.mock.module('@capacitor/core', {
    exports: {
      WebPlugin: require('@capacitor/core').WebPlugin,
      Capacitor: { isNativePlatform: () => true },
      registerPlugin(name) {
        assert.equal(name, 'Adyen');
        return native;
      },
    },
  });
  const { Card } = require('../dist/plugin.cjs.js');
  const card = new Card(
    { options: { environment: 'test' } },
    {
      amount: { value: 123, currency: 'eur' },
      countryCode: 'fi',
      brands: ['visa'],
      nativeCard: { componentOptions: { configuration: { showsSecurityCodeField: false } } },
    },
  );
  t.after(() => {
    card.unmount();
    assert.equal(events.size, 0);
  });
  card.mount();
  await new Promise(setImmediate);
  const [options] = native.presentCardComponent.mock.calls[0].arguments;
  assert.equal(options.amount, 123);
  assert.equal(options.currencyCode, 'EUR');
  assert.equal(options.countryCode, 'FI');
  assert.deepEqual(options.configuration.allowedCardTypes, ['visa']);
  assert.equal(options.configuration.showsSecurityCodeField, false);

  const webRef = card.componentRef;
  const view = {};
  card.render().ref({ updateCardState: (changes) => Object.assign(view, changes) });
  assert.equal(card.componentRef, webRef);
  await events.get('onCardSubmit')({ lastFour: '1234' });
  await events.get('onSubmit')({ paymentMethod: { brand: 'visa' } });
  assert.equal(view.lastFour, '1234');
  assert.equal(view.state, 'submitted');
  assert.equal(view.brand, 'visa');
  assert.equal(card.getNativeCardState().lastFour, '1234');
  assert.equal(native.hideComponent.mock.callCount(), 1);
});

test('native-only methods return Capacitor UNAVAILABLE on web', async () => {
  const { AdyenWeb } = await import('../dist/esm/web.js');
  const plugin = new AdyenWeb();
  for (const method of ['setCurrentPaymentMethods', 'presentCardComponent', 'hideComponent', 'destroyComponent']) {
    await assert.rejects(plugin[method](), { code: 'UNAVAILABLE' });
  }
});
