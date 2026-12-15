import test from 'node:test';
import assert from 'node:assert/strict';
import {
  clampSlideIndex,
  formatSlideCounter,
  getNextSlideIndex,
  getPrevSlideIndex,
  getSlideDirection,
  hasClientFeedback,
} from './testimonialSlider';

test('single-item slider stays safely at index 0', () => {
  assert.equal(getNextSlideIndex(0, 1), 0);
  assert.equal(getPrevSlideIndex(0, 1), 0);
  assert.equal(clampSlideIndex(3, 1), 0);
  assert.equal(formatSlideCounter(0, 1), '01 / 01');
});

test('multi-item slider wraps forward and backward cleanly', () => {
  assert.equal(getNextSlideIndex(0, 3), 1);
  assert.equal(getNextSlideIndex(2, 3), 0);
  assert.equal(getPrevSlideIndex(0, 3), 2);
  assert.equal(getPrevSlideIndex(2, 3), 1);
  assert.equal(formatSlideCounter(1, 3), '02 / 03');
});

test('slide direction handles normal and wrap-around transitions', () => {
  assert.equal(getSlideDirection(0, 1, 3), 1);
  assert.equal(getSlideDirection(2, 0, 3), 1);
  assert.equal(getSlideDirection(1, 0, 3), -1);
  assert.equal(getSlideDirection(0, 2, 3), -1);
});

test('hasClientFeedback distinguishes pending null/blank feedback from real quotes', () => {
  assert.equal(hasClientFeedback({ feedback: null }), false);
  assert.equal(hasClientFeedback({ feedback: '   ' }), false);
  assert.equal(hasClientFeedback({ feedback: 'Delivered ahead of schedule.' }), true);
});
