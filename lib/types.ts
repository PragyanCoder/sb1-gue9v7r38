/**
 * TypeScript type definitions for Pragyan
 */

export interface PragyanClientOptions {
  apiId: string | number;
  apiHash: string;
  botToken?: string;
  sessionName?: string;
  workDir?: string;
  plugins?: PluginConfig;
  parseMode?: ParseMode;
  noUpdates?: boolean;
  takeout?: boolean;
  sleepThreshold?: number;
  hidePassword?: boolean;
  maxConcurrentTransmissions?: number;
}

export interface PluginConfig {
  root: string;
  include?: string[];
  exclude?: string[];
}

export type ParseMode = 'markdown' | 'html' | null;

export interface Update {
  updateId: number;
  message?: Message;
  editedMessage?: Message;
  channelPost?: Message;
  editedChannelPost?: Message;
  inlineQuery?: InlineQuery;
  chosenInlineResult?: ChosenInlineResult;
  callbackQuery?: CallbackQuery;
  shippingQuery?: ShippingQuery;
  preCheckoutQuery?: PreCheckoutQuery;
  poll?: Poll;
  pollAnswer?: PollAnswer;
  myChatMember?: ChatMemberUpdated;
  chatMember?: ChatMemberUpdated;
  chatJoinRequest?: ChatJoinRequest;
}

export interface Message {
  messageId: number;
  from?: User;
  senderChat?: Chat;
  date: number;
  chat: Chat;
  forwardFrom?: User;
  forwardFromChat?: Chat;
  forwardFromMessageId?: number;
  forwardSignature?: string;
  forwardSenderName?: string;
  forwardDate?: number;
  isAutomaticForward?: boolean;
  replyToMessage?: Message;
  viaBot?: User;
  editDate?: number;
  hasProtectedContent?: boolean;
  mediaGroupId?: string;
  authorSignature?: string;
  text?: string;
  entities?: MessageEntity[];
  animation?: Animation;
  audio?: Audio;
  document?: Document;
  photo?: PhotoSize[];
  sticker?: Sticker;
  video?: Video;
  videoNote?: VideoNote;
  voice?: Voice;
  caption?: string;
  captionEntities?: MessageEntity[];
  contact?: Contact;
  dice?: Dice;
  game?: Game;
  poll?: Poll;
  venue?: Venue;
  location?: Location;
  newChatMembers?: User[];
  leftChatMember?: User;
  newChatTitle?: string;
  newChatPhoto?: PhotoSize[];
  deleteChatPhoto?: boolean;
  groupChatCreated?: boolean;
  supergroupChatCreated?: boolean;
  channelChatCreated?: boolean;
  messageAutoDeleteTimerChanged?: MessageAutoDeleteTimerChanged;
  migrateToChatId?: number;
  migrateFromChatId?: number;
  pinnedMessage?: Message;
  invoice?: Invoice;
  successfulPayment?: SuccessfulPayment;
  connectedWebsite?: string;
  passportData?: PassportData;
  proximityAlertTriggered?: ProximityAlertTriggered;
  videoChatScheduled?: VideoChatScheduled;
  videoChatStarted?: VideoChatStarted;
  videoChatEnded?: VideoChatEnded;
  videoChatParticipantsInvited?: VideoChatParticipantsInvited;
  webAppData?: WebAppData;
  replyMarkup?: InlineKeyboardMarkup;
}

export interface User {
  id: number;
  isBot: boolean;
  firstName: string;
  lastName?: string;
  username?: string;
  languageCode?: string;
  isPremium?: boolean;
  addedToAttachmentMenu?: boolean;
  canJoinGroups?: boolean;
  canReadAllGroupMessages?: boolean;
  supportsInlineQueries?: boolean;
}

export interface Chat {
  id: number;
  type: ChatType;
  title?: string;
  username?: string;
  firstName?: string;
  lastName?: string;
  photo?: ChatPhoto;
  bio?: string;
  hasPrivateForwards?: boolean;
  hasRestrictedVoiceAndVideoMessages?: boolean;
  joinToSendMessages?: boolean;
  joinByRequest?: boolean;
  description?: string;
  inviteLink?: string;
  pinnedMessage?: Message;
  permissions?: ChatPermissions;
  slowModeDelay?: number;
  messageAutoDeleteTime?: number;
  hasProtectedContent?: boolean;
  stickerSetName?: string;
  canSetStickerSet?: boolean;
  linkedChatId?: number;
  location?: ChatLocation;
}

export type ChatType = 'private' | 'group' | 'supergroup' | 'channel';

export interface MessageEntity {
  type: MessageEntityType;
  offset: number;
  length: number;
  url?: string;
  user?: User;
  language?: string;
}

export type MessageEntityType = 
  | 'mention'
  | 'hashtag'
  | 'cashtag'
  | 'bot_command'
  | 'url'
  | 'email'
  | 'phone_number'
  | 'bold'
  | 'italic'
  | 'underline'
  | 'strikethrough'
  | 'spoiler'
  | 'code'
  | 'pre'
  | 'text_link'
  | 'text_mention'
  | 'custom_emoji';

export interface PhotoSize {
  fileId: string;
  fileUniqueId: string;
  width: number;
  height: number;
  fileSize?: number;
}

export interface Animation {
  fileId: string;
  fileUniqueId: string;
  width: number;
  height: number;
  duration: number;
  thumb?: PhotoSize;
  fileName?: string;
  mimeType?: string;
  fileSize?: number;
}

export interface Audio {
  fileId: string;
  fileUniqueId: string;
  duration: number;
  performer?: string;
  title?: string;
  fileName?: string;
  mimeType?: string;
  fileSize?: number;
  thumb?: PhotoSize;
}

export interface Document {
  fileId: string;
  fileUniqueId: string;
  thumb?: PhotoSize;
  fileName?: string;
  mimeType?: string;
  fileSize?: number;
}

export interface Video {
  fileId: string;
  fileUniqueId: string;
  width: number;
  height: number;
  duration: number;
  thumb?: PhotoSize;
  fileName?: string;
  mimeType?: string;
  fileSize?: number;
}

export interface VideoNote {
  fileId: string;
  fileUniqueId: string;
  length: number;
  duration: number;
  thumb?: PhotoSize;
  fileSize?: number;
}

export interface Voice {
  fileId: string;
  fileUniqueId: string;
  duration: number;
  mimeType?: string;
  fileSize?: number;
}

export interface Contact {
  phoneNumber: string;
  firstName: string;
  lastName?: string;
  userId?: number;
  vcard?: string;
}

export interface Dice {
  emoji: string;
  value: number;
}

export interface PollOption {
  text: string;
  voterCount: number;
}

export interface PollAnswer {
  pollId: string;
  user: User;
  optionIds: number[];
}

export interface Poll {
  id: string;
  question: string;
  options: PollOption[];
  totalVoterCount: number;
  isClosed: boolean;
  isAnonymous: boolean;
  type: PollType;
  allowsMultipleAnswers: boolean;
  correctOptionId?: number;
  explanation?: string;
  explanationEntities?: MessageEntity[];
  openPeriod?: number;
  closeDate?: number;
}

export type PollType = 'regular' | 'quiz';

export interface Location {
  longitude: number;
  latitude: number;
  horizontalAccuracy?: number;
  livePeriod?: number;
  heading?: number;
  proximityAlertRadius?: number;
}

export interface Venue {
  location: Location;
  title: string;
  address: string;
  foursquareId?: string;
  foursquareType?: string;
  googlePlaceId?: string;
  googlePlaceType?: string;
}

export interface WebAppData {
  data: string;
  buttonText: string;
}

export interface ProximityAlertTriggered {
  traveler: User;
  watcher: User;
  distance: number;
}

export interface MessageAutoDeleteTimerChanged {
  messageAutoDeleteTime: number;
}

export interface VideoChatScheduled {
  startDate: number;
}

export interface VideoChatStarted {}

export interface VideoChatEnded {
  duration: number;
}

export interface VideoChatParticipantsInvited {
  users: User[];
}

export interface Invoice {
  title: string;
  description: string;
  startParameter: string;
  currency: string;
  totalAmount: number;
}

export interface SuccessfulPayment {
  currency: string;
  totalAmount: number;
  invoicePayload: string;
  shippingOptionId?: string;
  orderInfo?: OrderInfo;
  telegramPaymentChargeId: string;
  providerPaymentChargeId: string;
}

export interface OrderInfo {
  name?: string;
  phoneNumber?: string;
  email?: string;
  shippingAddress?: ShippingAddress;
}

export interface ShippingAddress {
  countryCode: string;
  state: string;
  city: string;
  streetLine1: string;
  streetLine2: string;
  postCode: string;
}

export interface PassportData {
  data: EncryptedPassportElement[];
  credentials: EncryptedCredentials;
}

export interface EncryptedPassportElement {
  type: PassportElementType;
  data?: string;
  phoneNumber?: string;
  email?: string;
  files?: PassportFile[];
  frontSide?: PassportFile;
  reverseSide?: PassportFile;
  selfie?: PassportFile;
  translation?: PassportFile[];
  hash: string;
}

export type PassportElementType =
  | 'personal_details'
  | 'passport'
  | 'driver_license'
  | 'identity_card'
  | 'internal_passport'
  | 'address'
  | 'utility_bill'
  | 'bank_statement'
  | 'rental_agreement'
  | 'passport_registration'
  | 'temporary_registration'
  | 'phone_number'
  | 'email';

export interface PassportFile {
  fileId: string;
  fileUniqueId: string;
  fileSize: number;
  fileDate: number;
}

export interface EncryptedCredentials {
  data: string;
  hash: string;
  secret: string;
}

export interface Sticker {
  fileId: string;
  fileUniqueId: string;
  width: number;
  height: number;
  isAnimated: boolean;
  isVideo: boolean;
  thumb?: PhotoSize;
  emoji?: string;
  setName?: string;
  premiumAnimation?: File;
  maskPosition?: MaskPosition;
  customEmojiId?: string;
  fileSize?: number;
}

export interface MaskPosition {
  point: MaskPositionPoint;
  xShift: number;
  yShift: number;
  scale: number;
}

export type MaskPositionPoint = 'forehead' | 'eyes' | 'mouth' | 'chin';

export interface Game {
  title: string;
  description: string;
  photo: PhotoSize[];
  text?: string;
  textEntities?: MessageEntity[];
  animation?: Animation;
}

export interface CallbackQuery {
  id: string;
  from: User;
  message?: Message;
  inlineMessageId?: string;
  chatInstance: string;
  data?: string;
  gameShortName?: string;
}

export interface ShippingQuery {
  id: string;
  from: User;
  invoicePayload: string;
  shippingAddress: ShippingAddress;
}

export interface PreCheckoutQuery {
  id: string;
  from: User;
  currency: string;
  totalAmount: number;
  invoicePayload: string;
  shippingOptionId?: string;
  orderInfo?: OrderInfo;
}

export interface ChatPhoto {
  smallFileId: string;
  smallFileUniqueId: string;
  bigFileId: string;
  bigFileUniqueId: string;
}

export interface ChatPermissions {
  canSendMessages?: boolean;
  canSendMediaMessages?: boolean;
  canSendPolls?: boolean;
  canSendOtherMessages?: boolean;
  canAddWebPagePreviews?: boolean;
  canChangeInfo?: boolean;
  canInviteUsers?: boolean;
  canPinMessages?: boolean;
}

export interface ChatLocation {
  location: Location;
  address: string;
}

export interface ChatMemberUpdated {
  chat: Chat;
  from: User;
  date: number;
  oldChatMember: ChatMember;
  newChatMember: ChatMember;
  inviteLink?: ChatInviteLink;
}

export interface ChatMember {
  status: ChatMemberStatus;
  user: User;
  isAnonymous?: boolean;
  customTitle?: string;
  canBeEdited?: boolean;
  canManageChat?: boolean;
  canPostMessages?: boolean;
  canEditMessages?: boolean;
  canDeleteMessages?: boolean;
  canManageVideoChats?: boolean;
  canRestrictMembers?: boolean;
  canPromoteMembers?: boolean;
  canChangeInfo?: boolean;
  canInviteUsers?: boolean;
  canPinMessages?: boolean;
  isMember?: boolean;
  canSendMessages?: boolean;
  canSendMediaMessages?: boolean;
  canSendPolls?: boolean;
  canSendOtherMessages?: boolean;
  canAddWebPagePreviews?: boolean;
  untilDate?: number;
}

export type ChatMemberStatus = 
  | 'creator'
  | 'administrator'
  | 'member'
  | 'restricted'
  | 'left'
  | 'kicked';

export interface ChatInviteLink {
  inviteLink: string;
  creator: User;
  createsJoinRequest: boolean;
  isPrimary: boolean;
  isRevoked: boolean;
  name?: string;
  expireDate?: number;
  memberLimit?: number;
  pendingJoinRequestCount?: number;
}

export interface ChatJoinRequest {
  chat: Chat;
  from: User;
  date: number;
  bio?: string;
  inviteLink?: ChatInviteLink;
}

export interface InlineQuery {
  id: string;
  from: User;
  query: string;
  offset: string;
  chatType?: ChatType;
  location?: Location;
}

export interface ChosenInlineResult {
  resultId: string;
  from: User;
  location?: Location;
  inlineMessageId?: string;
  query: string;
}

export interface InlineKeyboardMarkup {
  inlineKeyboard: InlineKeyboardButton[][];
}

export interface InlineKeyboardButton {
  text: string;
  url?: string;
  loginUrl?: LoginUrl;
  callbackData?: string;
  switchInlineQuery?: string;
  switchInlineQueryCurrentChat?: string;
  callbackGame?: CallbackGame;
  pay?: boolean;
}

export interface LoginUrl {
  url: string;
  forwardText?: string;
  botUsername?: string;
  requestWriteAccess?: boolean;
}

export interface CallbackGame {}

export interface ReplyKeyboardMarkup {
  keyboard: KeyboardButton[][];
  resizeKeyboard?: boolean;
  oneTimeKeyboard?: boolean;
  inputFieldPlaceholder?: string;
  selective?: boolean;
}

export interface KeyboardButton {
  text: string;
  requestContact?: boolean;
  requestLocation?: boolean;
  requestPoll?: KeyboardButtonPollType;
  webApp?: WebAppInfo;
}

export interface KeyboardButtonPollType {
  type?: PollType;
}

export interface WebAppInfo {
  url: string;
}

export interface ReplyKeyboardRemove {
  removeKeyboard: true;
  selective?: boolean;
}

export interface ForceReply {
  forceReply: true;
  inputFieldPlaceholder?: string;
  selective?: boolean;
}

export interface File {
  fileId: string;
  fileUniqueId: string;
  fileSize?: number;
  filePath?: string;
}

// Error types
export class PragyanError extends Error {
  constructor(message: string, public code?: string, public parameters?: any) {
    super(message);
    this.name = 'PragyanError';
  }
}

export class PeerIdError extends PragyanError {
  constructor(peer: string | number) {
    super(`Unable to resolve peer: ${peer}`, 'PEER_ID_INVALID', { peer });
    this.name = 'PeerIdError';
  }
}

export class RateLimitError extends PragyanError {
  constructor(retryAfter: number) {
    super(`Rate limit exceeded. Retry after ${retryAfter} seconds`, 'RATE_LIMIT_EXCEEDED', { retryAfter });
    this.name = 'RateLimitError';
  }
}

export class AuthenticationError extends PragyanError {
  constructor(message: string) {
    super(message, 'AUTHENTICATION_FAILED');
    this.name = 'AuthenticationError';
  }
}