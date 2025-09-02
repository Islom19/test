const tg = {
  token: 'token',
  chat_id: '-1002746555968',
};

export interface IMessage {
  name: string;
  phone: string;
  message?: string;
}

export function sendMessage(data: IMessage) {
  const currentDate = new Date();

  const message =
    '👤 Ismi: ' + data.name + '\n\n📞Tel:' + data.phone + '.' + '\n\n💬 Xabar:' + data.message + '\n\nVaqti:' + currentDate.toISOString();

  const encodedMessage = encodeURIComponent(message);
  const url = `https://api.telegram.org/bot${tg.token}/sendMessage?chat_id=${tg.chat_id}&text=${encodedMessage}`;

  try {
    const xht = new XMLHttpRequest();
    // if (!xht.responseText) {
    //     throw new Error('Internetga ulanishda muammo yuz berdi. Iltimos, internet ulanganligingizni tekshiring.');
    // }
    xht.onreadystatechange = function () {
      if (xht.readyState == XMLHttpRequest.DONE) {
        if (JSON.parse(xht.responseText).ok) {
          return { message: true };
        }
      }
    };
    xht.open('GET', url);
    xht.send();
    return {
      message: "So'rovingiz qabul qilindi",
      success: true,
    };
  } catch (error) {
    return { success: false, message: 'Qandaydir hatolik bor' };
  }
}

export function sendEmail(email: string) {
  const currentDate = new Date();

  const message = '💬 Email: ' + email + '\n\nVaqti:' + currentDate.toISOString();

  const encodedMessage = encodeURIComponent(message);
  const url = `https://api.telegram.org/bot${tg.token}/sendMessage?chat_id=${tg.chat_id}&text=${encodedMessage}`;

  try {
    const xht = new XMLHttpRequest();
    // if (!xht.responseText) {
    //     throw new Error('Internetga ulanishda muammo yuz berdi. Iltimos, internet ulanganligingizni tekshiring.');
    // }
    xht.onreadystatechange = function () {
      if (xht.readyState == XMLHttpRequest.DONE) {
        if (JSON.parse(xht.responseText).ok) {
          return { message: true };
        }
      }
    };
    xht.open('GET', url);
    xht.send();
    return {
      message: "So'rovingiz qabul qilindi ",
      success: true,
    };
  } catch (error) {
    return { success: false, message: 'Qandaydir hatolik bor' };
  }
}
