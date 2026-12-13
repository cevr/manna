/**
 * A radio group's role on a phone: a group named by its label, as VoiceOver
 * meets v2's (UIKit has no radio group). One 3.2.1 turns a labelled
 * `radiogroup` into one element and drops its radios from VoiceOver; a
 * labelled `group` keeps them.
 */
export const radioGroupRole = 'group';
