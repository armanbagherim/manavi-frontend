import assert from "node:assert/strict";
import { test } from "node:test";
import { publicName, safeGratitudePost, safeGratitudeReply, safeUserReview } from "../src/lib/public-name.ts";

test("phone, email and raw public alias never leak", () => {
  for (const value of ["09123456789", "۰۹۱۲۳۴۵۶۷۸۹", "٠٩١٢٣٤٥٦٧٨٩", "+98 912-345-6789", "Ali 09123456789", "example@example.test"]) {
    assert.equal(publicName(value), "کاربر");
    assert.equal(safeGratitudeReply({user_name: value}).user_name, "کاربر");
    assert.equal(safeGratitudePost({user_name: value, display_name: value, is_anonymous: true}).display_name, "");
  }
  assert.equal(publicName("علی رضایی"), "علی رضایی");
  assert.equal(publicName("همراه نور ۲"), "همراه نور ۲");
});

test("review public raw aliases and account-derived names are protected", () => {
  const review = safeUserReview({alias:"09123456789",author_name:"synthetic@example.test"})
  assert.equal(review.alias,null)
  assert.equal(review.author_name,"کاربر")
  assert.equal(safeUserReview({alias:"همراه نور",author_name:"09123456789"}).author_name,"همراه نور")
})
